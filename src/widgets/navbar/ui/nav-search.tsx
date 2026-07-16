"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import { Input } from "@/shared/ui/input";

export const NavSearch = () => {
  const searchParams = useSearchParams();
  const { replace } = useRouter();
  const [search, setSearch] = useState(searchParams?.get("search") ?? "");

  const handleSearch = useDebouncedCallback((searchValue: string) => {
    const params = new URLSearchParams(searchParams ?? {});
    if (searchValue) {
      params.set("search", searchValue);
    } else {
      params.delete("search");
    }
    console.log(params);
    replace(`/products?${params}`);
  }, 50);

  useEffect(() => {
    if (!searchParams?.get("search")) {
      setSearch("");
    }
  }, [searchParams]);

  return (
    <Input
      type="search"
      placeholder="search product..."
      className="dark:bg-muted max-w-xs"
      value={search}
      onChange={(e) => {
        setSearch(e.target.value);
        handleSearch(e.target.value);
      }}
    />
  );
};
