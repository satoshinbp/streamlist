"use client";

export default function Loading() {
  return (
    <div className="flex justify-center items-center p-10 rounded-lg">
      <div className="animate-spin w-12 h-12 rounded-full border-4 border-solid border-divider border-t-transparent will-change-transform" />
    </div>
  );
}
