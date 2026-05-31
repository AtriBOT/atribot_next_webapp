"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Search, Edit, Trash2, MoreHorizontal, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { getAllKits, deleteKit, updateKit } from "./actions";

interface Kit {
  id: number;
  slug: string;
  name: string;
  description: string;
  images: string[];
  price: number;
  components: string[] | null;
  testimonials: string[] | null;
  faqs: string[] | null;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export default function KitsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [kitToDelete, setKitToDelete] = useState<number | null>(null);
  const [kits, setKits] = useState<Kit[]>([]);
  const [loading, setLoading] = useState(true);
  const [draggedKit, setDraggedKit] = useState<Kit | null>(null);
  const [reordering, setReordering] = useState(false);

  useEffect(() => {
    loadKits();
  }, []);

  const loadKits = async () => {
    try {
      const data = await getAllKits();
      setKits(data);
    } catch (error) {
      console.error("Error loading kits:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredKits = kits.filter(kit =>
    kit.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id: number) => {
    setKitToDelete(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (kitToDelete) {
      try {
        await deleteKit(kitToDelete);
        await loadKits();
        setDeleteDialogOpen(false);
        setKitToDelete(null);
      } catch (error) {
        console.error("Error deleting kit:", error);
      }
    }
  };

  const formatPrice = (price: number) => {
    return `₹${price.toLocaleString()}`;
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString();
  };

  const handleDragStart = (kit: Kit) => {
    setDraggedKit(kit);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent, targetKit: Kit) => {
    e.preventDefault();
    if (!draggedKit || draggedKit.id === targetKit.id) return;

    setReordering(true);
    try {
      // Swap orders
      const newKits = [...kits];
      const draggedIndex = newKits.findIndex(k => k.id === draggedKit.id);
      const targetIndex = newKits.findIndex(k => k.id === targetKit.id);
      
      if (draggedIndex !== -1 && targetIndex !== -1) {
        // Swap order values
        const tempOrder = newKits[draggedIndex].order;
        newKits[draggedIndex].order = newKits[targetIndex].order;
        newKits[targetIndex].order = tempOrder;
        
        // Update both kits in database
        await Promise.all([
          updateKit(draggedKit.id, { order: newKits[draggedIndex].order }),
          updateKit(targetKit.id, { order: newKits[targetIndex].order })
        ]);
        
        // Refresh data to ensure correct ordering
        await loadKits();
      }
    } catch (error) {
      console.error("Error updating kit order:", error);
    } finally {
      setDraggedKit(null);
      setReordering(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Robotics Kits</h1>
          <p className="text-gray-500 mt-1">Manage your robotics kit inventory</p>
        </div>
        <Link href="/admin/store/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Kit
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <CardTitle>All Kits</CardTitle>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search kits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order</TableHead>
                  <TableHead>Kit Name</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Images</TableHead>
                  <TableHead>Components</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                      Loading...
                    </TableCell>
                  </TableRow>
                ) : filteredKits.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                      No kits found
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredKits.map((kit) => (
                    <TableRow 
                      key={kit.id}
                      className={`${
                        draggedKit?.id === kit.id ? 'opacity-50' : ''
                      } ${
                        reordering ? 'cursor-wait' : 'cursor-move'
                      }`}
                      draggable={!reordering}
                      onDragStart={() => handleDragStart(kit)}
                      onDragOver={handleDragOver}
                      onDrop={(e) => handleDrop(e, kit)}
                    >
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {reordering ? (
                            <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600"></div>
                          ) : (
                            <GripVertical className="h-4 w-4 text-gray-400 cursor-move" />
                          )}
                          {kit.order}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{kit.name}</TableCell>
                      <TableCell className="text-sm text-gray-500">{kit.slug}</TableCell>
                      <TableCell>{formatPrice(kit.price)}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{kit.images.length} images</Badge>
                      </TableCell>
                      <TableCell>
                        {kit.components && kit.components.length > 0 ? (
                          <Badge variant="secondary">{kit.components.length} components</Badge>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </TableCell>
                      <TableCell>{formatDate(kit.createdAt)}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild>
                              <Link href={`/admin/store/${kit.id}/edit`}>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-red-600"
                              onClick={() => handleDelete(kit.id)}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the kit.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
