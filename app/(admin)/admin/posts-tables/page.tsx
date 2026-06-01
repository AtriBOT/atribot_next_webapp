"use client";

import { useState, useEffect } from "react";
import { Cpu, Wrench, Monitor, Loader2, Plus, Trash2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getPostsTablesData } from "../_actions";
import { toast } from "sonner";
import Link from "next/link";

export default function AdminPostsTablesPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    const result = await getPostsTablesData();
    if (result.success) {
      setData(result.data);
    } else {
      toast.error(result.error || "Failed to fetch posts tables data");
    }
    setLoading(false);
  }

  if (loading) {
    return (
      <div className="flex h-[400px] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Posts Tables Data</h1>
        <p className="text-sm text-gray-500">Manage common data used in posts tables (Components, Tools, Software)</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Components Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-blue-600" />
              <CardTitle>Table Components</CardTitle>
            </div>
            <Link href="/dashboard/posts-tables/components">
              <Button size="sm">Manage All</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Post Link</TableHead>
                  <TableHead>Affiliate Link</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.components.slice(0, 5).map((item: any) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell className="text-sm text-blue-600 truncate max-w-[200px]">
                      {item.postLink || "-"}
                    </TableCell>
                    <TableCell className="text-sm text-orange-600 truncate max-w-[200px]">
                      {item.affiliateLink || "-"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Tools Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <Wrench className="h-5 w-5 text-orange-600" />
              <CardTitle>Table Tools</CardTitle>
            </div>
            <Link href="/dashboard/posts-tables/tools">
              <Button size="sm">Manage All</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Affiliate Link</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.tools.slice(0, 5).map((item: any) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell className="text-sm text-orange-600 truncate max-w-[200px]">
                      {item.affiliateLink || "-"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Software Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <Monitor className="h-5 w-5 text-purple-600" />
              <CardTitle>Table Software</CardTitle>
            </div>
            <Link href="/dashboard/posts-tables/software">
              <Button size="sm">Manage All</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Link</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.software.slice(0, 5).map((item: any) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell className="text-sm text-purple-600 truncate max-w-[200px]">
                      {item.link || "-"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
