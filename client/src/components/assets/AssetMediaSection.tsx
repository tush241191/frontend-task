"use client";

import { useState } from "react";
import type { Asset, AssetStatus } from "@/types";
import Badge from "../ui/Badge";
import { STATUS_CONFIG, STATUSES } from "@/config/status.config";
import {
  CheckCircleIcon,
  XCircleIcon,
  ExclamationCircleIcon,
  ArrowUpRightIcon,
  LinkIcon,
} from "@heroicons/react/16/solid";
import Button from "../ui/Button";
import Modal from "../ui/Modal";
import Select from "../ui/Select";
import { AssetsService } from "@/lib/api";
import { useRouter } from "next/navigation";

const AssetMediaSection = ({ asset }: { asset: Asset }) => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState<AssetStatus>(
    asset.status
  );
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpdateStatus = async () => {
    try {
      setIsUpdating(true);
      setError(null);

      await AssetsService.patchApiAssetsAssetId(asset.id, {
        status: selectedStatus,
      });

      setIsModalOpen(false);
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Failed to update status");
    } finally {
      setIsUpdating(false);
    }
  };
  return (
    <div className="flex w-full flex-col space-y-6 sm:space-y-8">
      <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-4">
        <Badge
          text={STATUS_CONFIG[asset.status]?.label || asset.status}
          bgColor={
            STATUS_CONFIG[asset.status]?.bgColorOpacity || "bg-gray-500/30"
          }
          textColor={STATUS_CONFIG[asset.status]?.textColor}
          icon={
            asset.status === "APPROVED" ? (
              <CheckCircleIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            ) : asset.status === "REJECTED" ? (
              <XCircleIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            ) : (
              <ExclamationCircleIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            )
          }
        />
        <Button
          onClick={() => setIsModalOpen(true)}
          variant="gradient"
          label="Edit Status"
          className="rounded-md bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-1.5 text-sm text-white shadow-lg hover:opacity-90"
        />
      </div>
      {/* Video + Thumbnail */}
      <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
        {/* VIDEO */}
        <div className="flex flex-col">
          <video
            src={asset.assetUrl}
            className="aspect-[9/16] w-48 rounded-xl bg-black sm:w-52 lg:w-60"
            controls
          />
          <p className="mt-2 text-center text-sm text-gray-400">Video</p>
        </div>

        {/* THUMBNAIL */}
        <div className="flex flex-col">
          <img
            src={asset.thumbnailUrl}
            className="aspect-[9/16] w-48 rounded-xl object-cover sm:w-52 lg:w-60"
          />
          <p className="mt-2 text-center text-sm text-gray-400">Thumbnail</p>
        </div>
      </div>

      <div className="mx-auto flex w-full flex-col items-center space-y-6 sm:space-y-8">
        {/* Sound Used */}
        <div className="w-full max-w-screen-sm px-2 sm:px-0">
          <p className="text-sm text-gray-400">Sound Used</p>
          <div className="mt-2 flex min-h-12 items-center justify-between gap-2 rounded-xl bg-[#1b1b1c] px-4 py-3">
            <div className="flex items-start gap-2">
              <LinkIcon className="h-4 w-4 flex-shrink-0 text-white" />
              <p className="break-all text-sm text-gray-200 sm:text-base">{asset.soundUrl}</p>
            </div>
            <a
              href={asset.soundUrl}
              target="_blank"
              className="flex-shrink-0 underline-offset-2 hover:underline"
            >
              <ArrowUpRightIcon className="h-6 w-6 text-white" />
            </a>
          </div>
        </div>

        {/* Creator Caption */}
        <div className="w-full max-w-screen-sm px-2 sm:px-0">
          <p className="text-sm text-gray-400">Creator's Caption</p>
          <textarea
            disabled
            value={asset.caption}
            className="mt-2 min-h-[100px] w-full resize-none rounded-xl bg-[#1b1b1c] p-4 text-sm text-gray-200 sm:text-base"
          />
        </div>
      </div>

      {/* Status Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Edit Asset Status"
      >
        <div className="space-y-4">
          <Select
            label="Select Status"
            id="status"
            value={selectedStatus}
            onChange={(value) => setSelectedStatus(value as AssetStatus)}
            options={STATUSES.map((status) => ({
              value: status,
              label: STATUS_CONFIG[status]?.label || status,
            }))}
          />

          {error && (
            <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <Button
              onClick={() => setIsModalOpen(false)}
              variant="outline"
              label="Cancel"
              className="flex-1 rounded-lg text-center"
            />
            <Button
              onClick={handleUpdateStatus}
              variant="primary"
              label={isUpdating ? "Updating..." : "Update Status"}
              className="flex-1 rounded-lg bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-center hover:opacity-90"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AssetMediaSection;
