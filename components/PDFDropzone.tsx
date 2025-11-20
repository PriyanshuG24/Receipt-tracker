"use client";
import { useUser } from "@clerk/nextjs";
import {
  DndContext,
  closestCorners,
  useSensor,
  useSensors,
  PointerSensor,
} from "@dnd-kit/core";
import { useSchematicEntitlement } from "@schematichq/schematic-react";
import { useRouter } from "next/navigation";
import React, { useCallback, useRef, useState } from "react";
import { uploadPDF } from "../actions/uploadPDF";
import { AlertCircle, CheckCircle, CloudUpload } from "lucide-react";
import { Button } from "./ui/button";
function PDFDropzone() {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const { user } = useUser();
  const router = useRouter();
  const {
    value: isFeatureEnabled,
    featureUsageExceeded,
    featureAllocation,
  } = useSchematicEntitlement("scans");
  const handleUpload = useCallback(
    async (files: FileList | File[]) => {
      if (!user) {
        alert("User sign in required");
        return;
      }
      const fileArray = Array.from(files);
      const pdfFiles = fileArray.filter(
        (file) =>
          file.type === "application/pdf" ||
          file.name.toLowerCase().endsWith(".pdf"),
      );
      if (pdfFiles.length === 0) {
        alert("Only PDF files are allowed");
        return;
      }
      setIsUploading(true);
      try {
        //upload files
        const newUploadFiles: string[] = [];
        for (const file of pdfFiles) {
          const formData = new FormData();
          formData.append("file", file);
          const result = await uploadPDF(formData);
          if (!result.success) {
            throw new Error(result.error);
          }
          newUploadFiles.push(file.name);
        }
        setUploadedFiles((prev) => [...prev, ...newUploadFiles]);
        setTimeout(() => {
          setUploadedFiles([]);
        }, 4000);
        router.push("/receipts");
      } catch (error) {
        console.error("Error uploading files:", error);
        alert("Failed to upload files");
      } finally {
        setIsUploading(false);
      }
    },
    [user, router],
  );
  const handleDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    setIsDraggingOver(true);
  }, []);
  const handleDragLeave = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    setIsDraggingOver(false);
  }, []);
  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      setIsDraggingOver(false);
      if (!user) {
        alert("User sign in required");
        return;
      }
      if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
        const file = event.dataTransfer.files;
        handleUpload(file);
      }
    },
    [user, handleUpload],
  );
  const triggerFileInput = useCallback(() => {
    fileInputRef.current?.click();
  }, []);
  const handleFileInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        handleUpload(e.target.files);
      }
    },
    [handleUpload],
  );
  const isUserSignedIn = !!user;
  const canUpload = isUserSignedIn && isFeatureEnabled;
  return (
    <DndContext
      sensors={useSensors(useSensor(PointerSensor))}
      collisionDetection={closestCorners}
    >
      <div className="w-full max-w-md mx-auto ">
        <div
          onDragOver={canUpload ? handleDragOver : undefined}
          onDragLeave={canUpload ? handleDragLeave : undefined}
          onDrop={canUpload ? handleDrop : (event) => event.preventDefault()}
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors
            ${isDraggingOver ? "border-blue-500 bg-blue-50" : "border-gray-300"}
            ${!canUpload ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {isUploading ? (
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500 mb-2"></div>
              <p>Uploading...</p>
            </div>
          ) : !isUserSignedIn ? (
            <>
              <CloudUpload className="mx-auto  h-12 w-12 text-gray-400" />
              <p className="mt-2 text-sm text-gray-600">
                Please sign in to upload files
              </p>
            </>
          ) : (
            <>
              <CloudUpload className="mx-auto  h-12 w-12 text-gray-400" />
              <p className="mt-2 text-sm text-gray-600">
                Drag and drop PDF files here or click to upload
              </p>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="application/pdf,.pdf"
                onChange={handleFileInputChange}
                className="hidden"
              />
              <Button
                onClick={triggerFileInput}
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 cursor-not-allowed"
                disabled={!isFeatureEnabled}
              >
                {isFeatureEnabled ? "Upload File" : "Upgrade to Upload"}
              </Button>
            </>
          )}
        </div>
        <div className="mt-4">
          {featureUsageExceeded && (
            <div className="flex items-center p-3 bg-red-50 border border-red-200 rounded-md text-red-600">
              <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
              <span>
                You have reached your limit of {featureAllocation} scans. Please
                upgrade your plan to continue.
              </span>
            </div>
          )}
        </div>
        {uploadedFiles.length > 0 && (
          <div className="mt-4">
            <h3 className="font-medium">Uploaded Files:</h3>
            <ul className="mt-2 text-sm text-gray-600 space-y-1">
              {uploadedFiles.map((file, index) => (
                <li key={index} className="flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-500" />
                  {file}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </DndContext>
  );
}
export default PDFDropzone;
