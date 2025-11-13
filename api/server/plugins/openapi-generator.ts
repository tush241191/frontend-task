import { writeFile, readFile, readdir } from "fs/promises";
import { resolve, join, relative } from "path";

export default defineNitroPlugin(async () => {
  // Generate OpenAPI spec when plugin loads
  await generateOpenAPISpec();
});

async function generateOpenAPISpec() {
  const serverDir = resolve(process.cwd(), "server/api");
  const routes = await scanRoutes(serverDir);

  const paths: any = {};
  const schemas: any = {
    Error: {
      type: "object",
      properties: {
        statusCode: {
          type: "integer",
          description: "HTTP status code",
        },
        statusMessage: {
          type: "string",
          description: "Error message",
        },
      },
    },
  };

  // Generate paths from discovered routes
  for (const route of routes) {
    const apiPath = route.path;
    const method = route.method.toLowerCase();

    if (!paths[apiPath]) {
      paths[apiPath] = {};
    }

    // Extract parameters from path
    const parameters: any[] = [];
    const paramMatches = apiPath.matchAll(/\{(\w+)\}/g);
    for (const match of paramMatches) {
      parameters.push({
        name: match[1],
        in: "path",
        required: true,
        description: `The ${match[1]} parameter`,
        schema: {
          type: match[1].toLowerCase().includes("id") ? "integer" : "string",
        },
      });
    }

    // Read file content to extract schema and comments
    const fileContent = await readFile(route.filePath, "utf-8");
    const zodSchema = extractZodSchema(fileContent);
    const comments = extractComments(fileContent);
    const errorCodes = extractErrorCodes(fileContent);

    // Build operation
    const operation: any = {
      summary: comments.summary || `${method.toUpperCase()} ${apiPath}`,
      description: comments.description || `Perform ${method.toUpperCase()} operation on ${apiPath}`,
      operationId: route.operationId,
      tags: [route.tag],
      responses: {
        "200": {
          description: "Successful response",
          content: {
            "application/json": {
              schema: {
                type: "object",
              },
            },
          },
        },
      },
    };

    if (parameters.length > 0) {
      operation.parameters = parameters;
    }

    // Add request body for POST, PUT, PATCH methods
    if (["post", "put", "patch"].includes(method) && zodSchema) {
      operation.requestBody = {
        required: true,
        content: {
          "application/json": {
            schema: zodSchema.schema,
          },
        },
      };
    }

    // Add error responses
    for (const errorCode of errorCodes) {
      operation.responses[errorCode.statusCode] = {
        description: errorCode.message,
        content: {
          "application/json": {
            schema: {
              $ref: "#/components/schemas/Error",
            },
          },
        },
      };
    }

    paths[apiPath][method] = operation;
  }

  const openAPISpec = {
    openapi: "3.0.0",
    info: {
      title: "Kyra Asset Management API",
      version: "1.0.0",
      description: "Auto-generated API documentation from route files",
    },
    servers: [
      {
        url: "http://localhost:8080",
        description: "Development server",
      },
    ],
    paths,
    components: {
      schemas,
    },
  };

  // Convert to YAML format
  const yamlContent = objectToYAML(openAPISpec);

  // Write to file
  const outputPath = resolve(process.cwd(), "openapi.yaml");
  await writeFile(outputPath, yamlContent, "utf-8");

  console.log(`\n✅ OpenAPI specification auto-generated from ${routes.length} route(s): ${outputPath}\n`);
}

async function scanRoutes(dir: string, baseDir = dir): Promise<any[]> {
  const routes: any[] = [];
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = join(dir, entry.name);

    if (entry.isDirectory()) {
      // Recursively scan subdirectories
      const subRoutes = await scanRoutes(fullPath, baseDir);
      routes.push(...subRoutes);
    } else if (entry.isFile()) {
      // Check if it's a route file (*.get.ts, *.post.ts, etc.)
      const match = entry.name.match(/^(.+)\.(get|post|put|patch|delete)\.ts$/);
      if (match) {
        const fileName = match[1];
        const method = match[2];

        // Build the API path
        const relativePath = relative(baseDir, dir);
        let apiPath = `/api/${relativePath}`;

        // Handle index files
        if (fileName !== "index") {
          apiPath = `${apiPath}/${fileName}`;
        }

        // Convert [param] to {param} for OpenAPI
        apiPath = apiPath.replace(/\[(\w+)\]/g, "{$1}");

        // Clean up double slashes
        apiPath = apiPath.replace(/\/+/g, "/");

        // Generate operation ID and tag
        const pathParts = apiPath.split("/").filter(Boolean);
        const operationId = `${method}${pathParts
          .map((p) => p.replace(/[{}]/g, "").charAt(0).toUpperCase() + p.replace(/[{}]/g, "").slice(1))
          .join("")}`;
        const tag = pathParts[1]
          ? pathParts[1].charAt(0).toUpperCase() + pathParts[1].slice(1)
          : "API";

        routes.push({
          path: apiPath,
          method: method.toUpperCase(),
          filePath: fullPath,
          operationId,
          tag,
        });
      }
    }
  }

  return routes;
}

function extractZodSchema(fileContent: string): any {
  // Look for Zod schema definitions
  const schemaMatch = fileContent.match(/const\s+schema\s*=\s*z\.object\(\{([^}]+)\}\)/s);
  if (!schemaMatch) return null;

  const schemaBody = schemaMatch[1];
  const properties: any = {};
  const required: string[] = [];

  // Parse Zod fields - improved regex to capture enum arguments
  const fieldMatches = schemaBody.matchAll(/(\w+):\s*z\.(\w+)\(([^)]*)\)([^,\n]*)/g);
  for (const match of fieldMatches) {
    const fieldName = match[1];
    const zodType = match[2];
    const zodArgs = match[3];
    const modifiers = match[4];

    required.push(fieldName);

    let type = "string";
    const propDef: any = { type };

    switch (zodType) {
      case "string":
        type = "string";
        if (modifiers.includes("min(")) {
          const minMatch = modifiers.match(/min\((\d+)\)/);
          if (minMatch) propDef.minLength = parseInt(minMatch[1]);
        }
        break;
      case "number":
        type = "number";
        break;
      case "boolean":
        type = "boolean";
        break;
      case "enum":
        type = "string";
        // Extract enum values - handle both inline arrays and variable references
        if (zodArgs.includes("[")) {
          // Inline array: z.enum(['a', 'b', 'c'])
          const enumMatch = zodArgs.match(/\[([^\]]+)\]/);
          if (enumMatch) {
            propDef.enum = enumMatch[1]
              .split(",")
              .map((v) => v.trim().replace(/['"]/g, ""));
          }
        } else if (zodArgs.trim()) {
          // Variable reference: z.enum(STATUSES)
          const varName = zodArgs.trim();
          const varMatch = fileContent.match(
            new RegExp(`const\\s+${varName}\\s*=\\s*\\[([^\\]]+)\\]`, "s")
          );
          if (varMatch) {
            propDef.enum = varMatch[1]
              .split(",")
              .map((v) => v.trim().replace(/['"]/g, ""));
          }
        }
        break;
    }

    propDef.type = type;
    properties[fieldName] = propDef;
  }

  return {
    schema: {
      type: "object",
      required,
      properties,
    },
  };
}

function extractComments(fileContent: string): any {
  const comments: any = {};

  // Extract JSDoc-style comments
  const commentMatch = fileContent.match(/\/\*\*\s*\n([^*]|\*(?!\/))*\*\//);
  if (commentMatch) {
    const commentText = commentMatch[0];

    // Extract summary (first line)
    const summaryMatch = commentText.match(/\*\s+(.+?)(?:\n|\*\/)/);
    if (summaryMatch) {
      comments.summary = summaryMatch[1].trim();
    }

    // Extract description
    const descLines: string[] = [];
    const lines = commentText.split("\n");
    for (let i = 1; i < lines.length - 1; i++) {
      const line = lines[i].replace(/^\s*\*\s?/, "").trim();
      if (line && !line.startsWith("@")) {
        descLines.push(line);
      }
    }
    if (descLines.length > 0) {
      comments.description = descLines.join(" ");
    }
  }

  return comments;
}

function extractErrorCodes(fileContent: string): any[] {
  const errors: any[] = [];

  // Find all createError calls
  const errorMatches = fileContent.matchAll(/createError\(\{[^}]*statusCode:\s*(\d+)[^}]*statusMessage:\s*["']([^"']+)["'][^}]*\}/g);

  for (const match of errorMatches) {
    errors.push({
      statusCode: match[1],
      message: match[2],
    });
  }

  return errors;
}

function objectToYAML(obj: any, indent = 0): string {
  const spaces = "  ".repeat(indent);
  let yaml = "";

  for (const [key, value] of Object.entries(obj)) {
    if (value === null || value === undefined) {
      yaml += `${spaces}${key}: null\n`;
    } else if (Array.isArray(value)) {
      yaml += `${spaces}${key}:\n`;
      value.forEach((item) => {
        if (typeof item === "object" && item !== null) {
          yaml += `${spaces}  -\n`;
          yaml += objectToYAML(item, indent + 2)
            .split("\n")
            .filter((line) => line.trim())
            .map((line) => `  ${line}`)
            .join("\n");
          yaml += "\n";
        } else {
          yaml += `${spaces}  - ${item}\n`;
        }
      });
    } else if (typeof value === "object" && value !== null) {
      yaml += `${spaces}${key}:\n`;
      yaml += objectToYAML(value, indent + 1);
    } else if (typeof value === "string") {
      // Handle multiline strings and special characters
      if (value.includes("\n") || value.includes(":")) {
        yaml += `${spaces}${key}: "${value}"\n`;
      } else {
        yaml += `${spaces}${key}: ${value}\n`;
      }
    } else {
      yaml += `${spaces}${key}: ${value}\n`;
    }
  }

  return yaml;
}
