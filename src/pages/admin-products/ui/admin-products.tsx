import React from "react";
import Link from "next/link";
import { LucidePenSquare } from "lucide-react";
import { fetchAdminProducts } from "@/entities/product";
import { EmptyList } from "@/shared/components/empty-list";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";
import { formatCurrency } from "@/shared/utils";
import { DeleteProductButton } from "@/features/delete-product";
import { Button } from "@/shared/components/button";

export const AdminProducts = async () => {
  const items = await fetchAdminProducts();
  if (items.length === 0) {
    return <EmptyList />;
  }
  return (
    <section>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product Name</TableHead>
            <TableHead>Company</TableHead>
            <TableHead>Price Name</TableHead>
            <TableHead>Actions Name</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => {
            const { id: productId, name, company, price } = item;
            return (
              <TableRow key={productId}>
                <TableCell>
                  <Link
                    href={`/products/${productId}`}
                    className="text-muted-foreground underline capitalize tracking-wide"
                  >
                    {name}
                  </Link>
                </TableCell>
                <TableCell>{company}</TableCell>
                <TableCell>{formatCurrency(price)}</TableCell>
                <TableCell className="flex items-center gap-x-4">
                  <Link href={`/admin/products/${productId}/edit`}>
                    <Button size="icon">
                      <LucidePenSquare />
                    </Button>
                  </Link>
                  <DeleteProductButton productId={productId} />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
        {/* caption */}
        <TableCaption className="capitalize">
          total products : {items.length}
        </TableCaption>
      </Table>
    </section>
  );
};
