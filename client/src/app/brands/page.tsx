"use client";

import { useRouter } from "next/navigation";
import {
  ChevronLeftIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Button from "@/components/ui/Button";

const mockBrands = [
  {
    id: 1,
    name: "MrBeast",
    description: "YouTube creator and philanthropist",
    logo: "🐅",
    status: "Active",
  },
  {
    id: 2,
    name: "Charli D'Amelio",
    description: "TikTok dancer and content creator",
    logo: "💃",
    status: "Active",
  },
  {
    id: 3,
    name: "Khaby Lame",
    description: "TikTok comedian and influencer",
    logo: "🤫",
    status: "Active",
  },
  {
    id: 4,
    name: "Emma Chamberlain",
    description: "YouTube vlogger and entrepreneur",
    logo: "☕",
    status: "Active",
  },
  {
    id: 5,
    name: "Addison Rae",
    description: "TikTok star and actress",
    logo: "✨",
    status: "Active",
  },
  {
    id: 6,
    name: "PewDiePie",
    description: "YouTube gaming and comedy creator",
    logo: "🎮",
    status: "Active",
  },
  {
    id: 7,
    name: "David Dobrik",
    description: "YouTube vlogger and podcaster",
    logo: "📹",
    status: "Active",
  },
  {
    id: 8,
    name: "Liza Koshy",
    description: "Actress and YouTube comedian",
    logo: "😂",
    status: "Active",
  },
  {
    id: 9,
    name: "James Charles",
    description: "Beauty influencer and makeup artist",
    logo: "💄",
    status: "Active",
  },
  {
    id: 10,
    name: "Zach King",
    description: "Digital illusionist and filmmaker",
    logo: "🪄",
    status: "Active",
  },
];

const BrandsPage = () => {
  const router = useRouter();

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Brands" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <Breadcrumb items={breadcrumbItems} />

        {/* Back Button and Header */}
        <div className="mb-8">
          <Button
            onClick={() => router.back()}
            variant="link"
            label="Back"
            prefixIcon={<ChevronLeftIcon className="mr-2 h-4 w-4" />}
            className="mb-4 inline-flex items-center text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Brands
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Manage and view all your brands
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {mockBrands.map((brand) => (
            <div
              key={brand.id}
              className="rounded-lg bg-white p-6 shadow hover:shadow-lg transition-shadow dark:bg-gray-800"
            >
              <div className="flex items-center justify-between">
                <div className="text-4xl">{brand.logo}</div>
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
                  {brand.status}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
                {brand.name}
              </h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                {brand.description}
              </p>
              <Button
                href={`/brands/${brand.id}`}
                variant="link"
                label="View Details"
                suffixIcon={<ArrowRightIcon className="ml-1 h-4 w-4" />}
                className="mt-4"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BrandsPage;
