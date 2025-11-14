import type { H3Event } from "h3";

export default defineEventHandler(async (event: H3Event) => {
	const assetId = Number(getRouterParam(event, "assetId"));
	const store = useStorage("memory");
	const assets = await store.getItem<any[]>("assets");

	if (!assets) {
		throw createError({ statusCode: 404, statusMessage: "Assets not found" });
	}

	const asset = assets.find((a) => a.id === assetId);

	if (!asset) {
		throw createError({
			statusCode: 404,
			statusMessage: "Asset not found",
		});
	}

	return asset;
});
