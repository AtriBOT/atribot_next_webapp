"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Loader2, Image as ImageIcon, BookOpen, Upload, DollarSign, Video } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group";
import { createProject, updateProject, getProjectCategories, getAllTutorials } from "../../_actions";
import { getTableComponents, getTableTools, getTableSoftware } from "../../../posts-tables/_actions";
import { toast } from "sonner";
import Image from "next/image";
import TiptapEditor from "@/components/editor/TiptapEditor";
import { Plus, X, ChevronUp, ChevronDown } from "lucide-react";
import { uploadImage } from "@/lib/imagekit-client";

interface CreateProjectFormProps {
  initialData?: any;
  isEditing?: boolean;
}

interface RequirementItem {
  itemId: string;
  quantity: number;
  comment: string;
}

const RequirementSection = ({ 
  title, 
  items, 
  options, 
  onChange, 
  type 
}: { 
  title: string; 
  items: RequirementItem[]; 
  options: any[]; 
  onChange: (items: RequirementItem[]) => void;
  type: string;
}) => {
  const addItem = () => {
    onChange([...items, { itemId: "", quantity: 1, comment: "" }]);
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof RequirementItem, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    onChange(newItems);
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === items.length - 1) return;
    const newItems = [...items];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newItems[index], newItems[targetIndex]] = [newItems[targetIndex], newItems[index]];
    onChange(newItems);
  };

  return (
    <Card className="w-full">
      <CardHeader className="border-b bg-gray-50/50 py-4">
        <CardTitle className="text-center text-lg font-medium text-gray-700">{title}</CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {items.map((item, index) => {
          const selectedOption = options.find(o => o.id.toString() === item.itemId);
          return (
            <div key={index} className="relative border rounded-lg overflow-hidden">
              <div className="flex items-center justify-between p-2 bg-gray-50/50 border-b">
                <div className="flex gap-1">
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-8 w-8"
                    onClick={() => moveItem(index, 'up')}
                    disabled={index === 0}
                  >
                    <ChevronUp className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="h-8 w-8"
                    onClick={() => moveItem(index, 'down')}
                    disabled={index === items.length - 1}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </div>
                <Button 
                  variant="red" 
                  size="sm" 
                  onClick={() => removeItem(index)}
                >
                  <X className="mr-1 h-3.3 w-3.3" /> Delete
                </Button>
              </div>

              <div className="p-4 grid grid-cols-12 gap-4 items-center">
                <div className="col-span-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  * {type}
                </div>
                
                <div className="col-span-8">
                  <Select
                    value={item.itemId}
                    onValueChange={(value) => updateItem(index, 'itemId', value)}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder={`Select a ${type.toLowerCase()}`}>
                        {selectedOption && (
                          <div className="flex items-center gap-3">
                            {selectedOption.image && (
                              <div className="relative h-8 w-8 rounded border overflow-hidden">
                                <Image src={selectedOption.image} alt="" fill className="object-cover" />
                              </div>
                            )}
                            <span>{selectedOption.name}</span>
                          </div>
                        )}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {options.map((opt) => (
                        <SelectItem key={opt.id} value={opt.id.toString()}>
                          <div className="flex items-center gap-3">
                            {opt.image && (
                              <div className="relative h-8 w-8 rounded border overflow-hidden">
                                <Image src={opt.image} alt="" fill className="object-cover" />
                              </div>
                            )}
                            <span>{opt.name}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="col-span-2 flex items-center gap-2">
                  <span className="text-gray-400">×</span>
                  <Input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value) || 1)}
                    className="h-12 text-center font-bold text-lg"
                  />
                </div>
              </div>

              <div className="px-4 py-2 bg-gray-50/30 border-t">
                {item.comment !== undefined ? (
                  <div className="space-y-2 py-2">
                    <Label className="text-[10px] font-bold text-gray-400 uppercase">Comment</Label>
                    <Input
                      value={item.comment}
                      onChange={(e) => updateItem(index, 'comment', e.target.value)}
                      placeholder="Add a comment..."
                      className="h-8 text-sm"
                    />
                  </div>
                ) : (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-blue-600 text-[10px] font-bold uppercase tracking-wider p-0 h-auto hover:bg-transparent"
                    onClick={() => updateItem(index, 'comment', '')}
                  >
                    Add Comment
                  </Button>
                )}
              </div>
            </div>
          );
        })}

        <Button 
          onClick={addItem} 
          variant="green"
          className="w-full h-12 uppercase"
        >
          <Plus className="mr-2 h-5 w-5" /> Add Another {type}
        </Button>
      </CardContent>
    </Card>
  );
};

const KnowledgeRequiredSection = ({ 
  items, 
  options, 
  onChange 
}: { 
  items: string[]; 
  options: any[]; 
  onChange: (items: string[]) => void;
}) => {
  const addItem = () => {
    onChange([...items, ""]);
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, value: string) => {
    const newItems = [...items];
    newItems[index] = value;
    onChange(newItems);
  };

  return (
    <Card className="w-full">
      <CardHeader className="border-b bg-gray-50/50 py-4">
        <CardTitle className="text-center text-lg font-medium text-gray-700">Knowledge Required (Tutorials)</CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        {items.map((itemId, index) => {
          const selectedOption = options.find(o => o.id.toString() === itemId);
          return (
            <div key={index} className="flex items-center gap-4">
              <div className="flex-1">
                <Select
                  value={itemId}
                  onValueChange={(value) => updateItem(index, value)}
                >
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select a tutorial">
                      {selectedOption && (
                        <div className="flex items-center gap-3">
                          {selectedOption.featuredImage && (
                            <div className="relative h-8 w-8 rounded border overflow-hidden">
                              <Image src={selectedOption.featuredImage} alt="" fill className="object-cover" />
                            </div>
                          )}
                          <span>{selectedOption.title}</span>
                        </div>
                      )}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {options.map((opt) => (
                      <SelectItem key={opt.id} value={opt.id.toString()}>
                        <div className="flex items-center gap-3">
                          {opt.featuredImage && (
                            <div className="relative h-8 w-8 rounded border overflow-hidden">
                              <Image src={opt.featuredImage} alt="" fill className="object-cover" />
                            </div>
                          )}
                          <span>{opt.title}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button 
                variant="red" 
                size="icon" 
                onClick={() => removeItem(index)}
                className="h-12 w-12"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          );
        })}

        <Button 
          onClick={addItem} 
          variant="blue"
          className="w-full h-12 uppercase"
        >
          <Plus className="mr-2 h-5 w-5" /> Add Related Tutorial
        </Button>
      </CardContent>
    </Card>
  );
};

const CircuitDiagramSection = ({ 
  items, 
  onChange 
}: { 
  items: any[]; 
  onChange: (items: any[]) => void;
}) => {
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const addItem = () => {
    onChange([...items, { url: "", comment: "" }]);
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: string, value: string) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    onChange(newItems);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingIndex(index);
      setUploadProgress(0);
      const url = await uploadImage(file, ({ progress }) => {
        setUploadProgress(progress);
      });
      updateItem(index, 'url', url);
      toast.success("Circuit diagram uploaded");
    } catch (error: any) {
      toast.error(error.message || "Upload failed");
    } finally {
      setUploadingIndex(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <Card className="w-full">
      <CardHeader className="border-b bg-gray-50/50 py-4">
        <CardTitle className="text-center text-lg font-medium text-gray-700">Circuit Diagrams</CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          onChange={(e) => {
            if (uploadingIndex !== null) {
              handleFileUpload(e, uploadingIndex);
            }
          }}
        />
        {items.map((item, index) => (
          <div key={index} className="relative border rounded-lg overflow-hidden bg-white p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Circuit {index + 1}</span>
              <Button 
                variant="red" 
                size="sm" 
                className="h-8 uppercase text-xs"
                onClick={() => removeItem(index)}
              >
                <X className="mr-1 h-3.3 w-3.3" /> Remove
              </Button>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-bold text-gray-400 uppercase">Image URL or Upload</Label>
              <div className="flex gap-2">
                <Input
                  value={item.url}
                  onChange={(e) => updateItem(index, 'url', e.target.value)}
                  placeholder="https://example.com/circuit.jpg"
                  className="h-12"
                />
                <Button
                  type="button"
                  variant="outline"
                  className="h-12 w-12 flex-shrink-0"
                  onClick={() => {
                    setUploadingIndex(index);
                    fileInputRef.current?.click();
                  }}
                  disabled={uploadingIndex !== null}
                >
                  {uploadingIndex === index ? (
                    <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
                  ) : (
                    <Upload className="h-5 w-5 text-gray-500" />
                  )}
                </Button>
              </div>
              {uploadingIndex === index && (
                <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
                  <div 
                    className="bg-blue-600 h-full transition-all duration-300" 
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-bold text-gray-400 uppercase">Comment</Label>
              <Input
                value={item.comment}
                onChange={(e) => updateItem(index, 'comment', e.target.value)}
                placeholder="Add a comment about this circuit diagram..."
                className="h-10 text-sm"
              />
            </div>

            {item.url && (
              <div className="relative aspect-video rounded-lg border bg-gray-50 overflow-hidden">
                <Image
                  src={item.url}
                  alt={`Circuit ${index + 1}`}
                  fill
                  className="object-contain"
                />
              </div>
            )}
          </div>
        ))}

        <Button 
          onClick={addItem} 
          variant="blue"
          className="w-full h-12 uppercase"
        >
          <Plus className="mr-2 h-5 w-5" /> Add Another Circuit
        </Button>
      </CardContent>
    </Card>
  );
};

const CodeSnippetSection = ({ 
  items, 
  onChange 
}: { 
  items: any[]; 
  onChange: (items: any[]) => void;
}) => {
  const addItem = () => {
    onChange([...items, { title: "", code: "", language: "cpp" }]);
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: string, value: string) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    onChange(newItems);
  };

  return (
    <Card className="w-full">
      <CardHeader className="border-b bg-gray-50/50 py-4">
        <CardTitle className="text-center text-lg font-medium text-gray-700">Source Code Snippets</CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {items.map((item, index) => (
          <div key={index} className="relative border rounded-lg overflow-hidden bg-white shadow-sm">
            <div className="flex items-center justify-between p-2 bg-gray-50/50 border-b">
              <div className="flex items-center gap-4 flex-1">
                <div className="flex-1">
                  <Input
                    value={item.title}
                    onChange={(e) => updateItem(index, 'title', e.target.value)}
                    placeholder="File name or headline (e.g. main.ino)"
                    className="h-8 bg-white text-sm font-medium"
                  />
                </div>
                <div className="w-32">
                  <Select
                    value={item.language}
                    onValueChange={(value) => updateItem(index, 'language', value)}
                  >
                    <SelectTrigger className="h-8 bg-white text-xs">
                      <SelectValue placeholder="Language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cpp">C++ / Arduino</SelectItem>
                      <SelectItem value="python">Python</SelectItem>
                      <SelectItem value="javascript">JavaScript</SelectItem>
                      <SelectItem value="css">CSS</SelectItem>
                      <SelectItem value="html">HTML</SelectItem>
                      <SelectItem value="json">JSON</SelectItem>
                      <SelectItem value="bash">Bash / Shell</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className="ml-2 h-8 w-8 p-0 text-gray-400 hover:text-red-600"
                onClick={() => removeItem(index)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="relative">
              <Textarea
                value={item.code}
                onChange={(e) => updateItem(index, 'code', e.target.value)}
                placeholder="Paste your code here..."
                className="min-h-[200px] max-h-[400px] font-mono text-sm p-4 resize-y border-none focus-visible:ring-0 rounded-none bg-slate-950 text-slate-50 placeholder:text-slate-500"
                spellCheck={false}
              />
            </div>
          </div>
        ))}

        <Button 
          onClick={addItem} 
          variant="blue"
          className="w-full h-12 uppercase"
        >
          <Plus className="mr-2 h-5 w-5" /> Add Another Code Snippet
        </Button>
      </CardContent>
    </Card>
  );
};

export default function CreateProjectForm({ initialData, isEditing = false }: CreateProjectFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("basic");
  const [categories, setCategories] = useState<any[]>([]);
  const [tutorials, setTutorials] = useState<any[]>([]);
  
  const [tableComponents, setTableComponents] = useState<any[]>([]);
  const [tableTools, setTableTools] = useState<any[]>([]);
  const [tableSoftware, setTableSoftware] = useState<any[]>([]);

  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const parseJsonData = (data: any) => {
    try {
      return typeof data === 'string' && data.startsWith('[') ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  };

  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    slug: initialData?.slug || "",
    excerpt: initialData?.excerpt || "",
    featuredImage: initialData?.featuredImage || "",
    categoryId: initialData?.categoryId?.toString() || "",
    published: initialData?.published || false,
    introduction: initialData?.introduction || "",
    componentsRequired: parseJsonData(initialData?.componentsRequired),
    toolsRequired: parseJsonData(initialData?.toolsRequired),
    softwareRequired: parseJsonData(initialData?.softwareRequired),
    knowledgeRequired: parseJsonData(initialData?.knowledgeRequired),
    stepByStep: initialData?.stepByStep || "",
    circuitDiagram: parseJsonData(initialData?.circuitDiagram),
    codeSnippets: parseJsonData(initialData?.codeExplanation),
    youtubeVideo: initialData?.youtubeVideo || "",
    isPaid: initialData?.isPaid ?? false,
    price: initialData?.price ?? 0,
    lockCircuitDiagram: initialData?.lockCircuitDiagram ?? true,
    lockSourceCode: initialData?.lockSourceCode ?? true,
    isFeatured: initialData?.isFeatured ?? false,
    isBest: initialData?.isBest ?? false,
  });

  const creatorRevenue = useMemo(() => {
    const price = Number(formData.price) || 0;
    return Math.round(price * 0.8);
  }, [formData.price]);

  const platformFee = useMemo(() => {
    const price = Number(formData.price) || 0;
    return Math.round(price * 0.2);
  }, [formData.price]);

  useEffect(() => {
    async function fetchData() {
      const [catRes, tutRes, compRes, toolRes, softRes] = await Promise.all([
        getProjectCategories(),
        getAllTutorials(),
        getTableComponents(),
        getTableTools(),
        getTableSoftware(),
      ]);

      if (catRes.success) setCategories(catRes.data || []);
      if (tutRes.success) setTutorials(tutRes.data || []);
      if (compRes.success) setTableComponents(compRes.data || []);
      if (toolRes.success) setTableTools(toolRes.data || []);
      if (softRes.success) setTableSoftware(softRes.data || []);
    }
    fetchData();
  }, []);

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData((prev) => ({
      ...prev,
      title,
      slug: prev.slug === generateSlug(prev.title) ? generateSlug(title) : prev.slug,
    }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      setUploadProgress(0);
      const url = await uploadImage(file, ({ progress }) => {
        setUploadProgress(progress);
      });
      setFormData({ ...formData, featuredImage: url });
      toast.success("Image uploaded successfully");
    } catch (error: any) {
      toast.error(error.message || "Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.slug) {
      toast.error("Title and Slug are required");
      return;
    }

    setLoading(true);

    const dataToSubmit = {
      ...formData,
      categoryId: formData.categoryId && formData.categoryId !== "none" ? parseInt(formData.categoryId) : null,
      componentsRequired: JSON.stringify(formData.componentsRequired),
      toolsRequired: JSON.stringify(formData.toolsRequired),
      softwareRequired: JSON.stringify(formData.softwareRequired),
      knowledgeRequired: JSON.stringify(formData.knowledgeRequired),
      circuitDiagram: JSON.stringify(formData.circuitDiagram),
      codeExplanation: JSON.stringify(formData.codeSnippets),
    };

    const result = isEditing 
      ? await updateProject(initialData.id, dataToSubmit)
      : await createProject(dataToSubmit);

    if (result.success) {
      toast.success(isEditing ? "Project updated successfully" : "Project created successfully");
      router.push("/dashboard/projects/posts");
    } else {
      toast.error(result.error || "Failed to save project");
    }
    setLoading(false);
  };

  const tabs = [
    { id: "basic", title: "Basic Info" },
    { id: "intro", title: "Introduction" },
    { id: "media", title: "Media" },
    { id: "monetization", title: "Monetization" },
    { id: "knowledge", title: "Knowledge" },
    { id: "components", title: "Components" },
    { id: "tools", title: "Tools" },
    { id: "software", title: "Software" },
    { id: "steps", title: "Step by Step" },
    { id: "circuit", title: "Circuit" },
    { id: "code", title: "Code" },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/projects/posts">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{isEditing ? "Edit Project" : "New Project"}</h1>
            <p className="text-sm text-gray-500">{tabs.find(t => t.id === activeTab)?.title}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="green" onClick={handleSubmit} disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            {isEditing ? "Update Project" : "Publish Project"}
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full justify-start overflow-y-hidden bg-transparent border-b rounded-none h-auto p-0 ">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-none bg-transparent px-4 py-2"
            >
              {tab.title}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="mt-6">
          <TabsContent value="basic">
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Project Title</Label>
                      <Input
                        id="title"
                        required
                        value={formData.title}
                        onChange={handleTitleChange}
                        placeholder="e.g. Smart Home Automation System"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="slug">Slug</Label>
                      <Input
                        id="slug"
                        required
                        value={formData.slug}
                        onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                        placeholder="smart-home-automation-system"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="categoryId">Category</Label>
                      <Select
                        value={formData.categoryId}
                        onValueChange={(value) => setFormData({ ...formData, categoryId: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">None</SelectItem>
                          {categories.map((cat) => (
                            <SelectItem key={cat.id} value={cat.id.toString()}>
                              {cat.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="published">Status</Label>
                      <Select
                        value={formData.published ? "true" : "false"}
                        onValueChange={(value) => setFormData({ ...formData, published: value === "true" })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="false">Draft</SelectItem>
                          <SelectItem value="true">Published</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3 rounded-xl border bg-gray-50/50 p-4">
                      <Label className="text-sm font-semibold">Homepage Placement</Label>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <p className="text-sm font-medium">Featured Project</p>
                          <p className="text-xs text-gray-500">Show as the top hero project on homepage</p>
                        </div>
                        <Switch
                          checked={formData.isFeatured}
                          onCheckedChange={(checked) =>
                            setFormData({ ...formData, isFeatured: checked })
                          }
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <p className="text-sm font-medium">Best Project</p>
                          <p className="text-xs text-gray-500">Include in Best Projects section on homepage</p>
                        </div>
                        <Switch
                          checked={formData.isBest}
                          onCheckedChange={(checked) =>
                            setFormData({ ...formData, isBest: checked })
                          }
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Featured Image</Label>
                      <div className="flex flex-col gap-3">
                        <div className="relative aspect-video rounded-lg border bg-gray-50 overflow-hidden">
                          {formData.featuredImage ? (
                            <Image
                              src={formData.featuredImage}
                              alt="Preview"
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="flex items-center justify-center h-full">
                              <ImageIcon className="h-10 w-10 text-gray-300" />
                            </div>
                          )}
                          {uploading && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm">
                              <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                              <span className="mt-2 text-sm font-bold text-blue-600">{uploadProgress}%</span>
                            </div>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Input
                            value={formData.featuredImage}
                            onChange={(e) => setFormData({ ...formData, featuredImage: e.target.value })}
                            placeholder="Image URL or upload"
                          />
                          <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileUpload}
                            accept="image/*"
                            className="hidden"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            className="flex-shrink-0 h-10 w-10"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={uploading}
                          >
                            <Upload className="h-4 w-4" />
                          </Button>
                        </div>
                        <p className="text-[10px] text-gray-500 font-medium italic">
                          Paste a direct image URL or click the upload icon to select a file
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="excerpt">Excerpt</Label>
                  <Textarea
                    id="excerpt"
                    value={formData.excerpt}
                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                    placeholder="Brief description of the project..."
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="media">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="h-5 w-5 text-red-600" />
                  Media Assets
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="youtubeVideo" className="text-sm font-semibold">
                      YouTube Demo Video
                    </Label>
                    <p className="text-xs text-gray-500 mb-2">
                      Paste a YouTube URL (youtube.com/watch?v=..., youtu.be/..., or youtube.com/shorts/...)
                    </p>
                    <Input
                      id="youtubeVideo"
                      type="url"
                      placeholder="https://youtube.com/watch?v=..."
                      value={formData.youtubeVideo}
                      onChange={(e) => setFormData({ ...formData, youtubeVideo: e.target.value })}
                    />
                  </div>
                  
                  {formData.youtubeVideo && (
                    <div className="rounded-xl overflow-hidden border bg-gray-50 aspect-video shadow-inner">
                      <iframe
                        className="w-full h-full"
                        src={`https://www.youtube.com/embed/${
                          formData.youtubeVideo.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)?.[1] || ''
                        }`}
                        title="YouTube preview"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="monetization">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green-600" />
                  Monetization
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-4">
                  <Label className="text-sm font-semibold">Project Type</Label>
                  <RadioGroup
                    value={formData.isPaid ? "premium" : "free"}
                    onValueChange={(value) => {
                      const isPaid = value === "premium";
                      setFormData({
                        ...formData,
                        isPaid,
                        price: isPaid ? (formData.price || 0) : 0,
                      });
                    }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    <div>
                      <RadioGroupItem value="free" id="free" className="peer sr-only" />
                      <Label
                        htmlFor="free"
                        className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-white p-4 hover:bg-gray-50 peer-data-[state=checked]:border-green-500 peer-data-[state=checked]:bg-green-50/50 cursor-pointer h-full transition-all"
                      >
                        <Badge className="mb-3 bg-green-600 hover:bg-green-600 text-white">Free</Badge>
                        <div className="text-center space-y-1">
                          <p className="text-2xl font-bold text-gray-900">₹0</p>
                          <p className="text-xs text-gray-500">Free access to everyone</p>
                        </div>
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem value="premium" id="premium" className="peer sr-only" />
                      <Label
                        htmlFor="premium"
                        className="flex flex-col items-center justify-between rounded-xl border-2 border-muted bg-white p-4 hover:bg-gray-50 peer-data-[state=checked]:border-purple-500 peer-data-[state=checked]:bg-purple-50/50 cursor-pointer h-full transition-all"
                      >
                        <Badge className="mb-3 bg-purple-600 hover:bg-purple-600 text-white">Premium</Badge>
                        <div className="text-center space-y-1">
                          <p className="text-2xl font-bold text-gray-900">Paid</p>
                          <p className="text-xs text-gray-500">Users purchase to unlock full content</p>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {formData.isPaid && (
                  <div className="space-y-4 p-6 rounded-xl border bg-gradient-to-br from-purple-50 to-blue-50">
                    <div className="space-y-2">
                      <Label htmlFor="price" className="text-sm font-semibold">
                        Project Price (₹)
                      </Label>
                      <Input
                        id="price"
                        type="number"
                        min="1"
                        placeholder="e.g. 499"
                        value={formData.price || ""}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          setFormData({
                            ...formData,
                            price: isNaN(val) ? 0 : Math.max(0, val),
                          });
                        }}
                        className="h-12 text-lg font-semibold"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  <Label className="text-sm font-semibold">Premium Content</Label>
                  <div className="space-y-3 rounded-xl border bg-gray-50/50 p-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium">Lock Circuit Diagram</p>
                        <p className="text-xs text-gray-500">Hide behind paywall if premium</p>
                      </div>
                      <Switch
                        checked={formData.lockCircuitDiagram}
                        onCheckedChange={(checked) =>
                          setFormData({ ...formData, lockCircuitDiagram: checked })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium">Lock Source Code</p>
                        <p className="text-xs text-gray-500">Hide behind paywall if premium</p>
                      </div>
                      <Switch
                        checked={formData.lockSourceCode}
                        onCheckedChange={(checked) =>
                          setFormData({ ...formData, lockSourceCode: checked })
                        }
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-sm font-semibold">Creator Revenue Split</Label>
                  <div className="rounded-2xl border bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 space-y-6 shadow-xl">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="rounded-xl bg-white/10 backdrop-blur p-4 space-y-1">
                        <p className="text-xs uppercase tracking-wider text-white/60 font-semibold">Creator</p>
                        <p className="text-2xl font-extrabold text-green-400">80%</p>
                      </div>
                      <div className="rounded-xl bg-white/10 backdrop-blur p-4 space-y-1">
                        <p className="text-xs uppercase tracking-wider text-white/60 font-semibold">AtriBOT Fee</p>
                        <p className="text-2xl font-extrabold text-orange-400">20%</p>
                      </div>
                    </div>
                    {formData.isPaid && (
                      <div className="border-t border-white/10 pt-6 space-y-3">
                        <p className="text-center text-sm text-white/70 font-medium">Estimated earnings</p>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="rounded-xl bg-white/5 p-4 space-y-1">
                            <p className="text-xs text-white/60 font-semibold">You receive</p>
                            <p className="text-2xl font-bold text-green-400">₹{creatorRevenue.toLocaleString()}</p>
                          </div>
                          <div className="rounded-xl bg-white/5 p-4 space-y-1">
                            <p className="text-xs text-white/60 font-semibold">AtriBOT</p>
                            <p className="text-2xl font-bold text-orange-400">₹{platformFee.toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="intro">
            <Card>
              <CardHeader>
                <CardTitle>Introduction</CardTitle>
              </CardHeader>
              <CardContent>
                <TiptapEditor
                  content={formData.introduction}
                  onChange={(content) => setFormData({ ...formData, introduction: content })}
                  placeholder="Write an introduction for this project..."
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="knowledge">
            <KnowledgeRequiredSection
              items={formData.knowledgeRequired}
              options={tutorials}
              onChange={(items) => setFormData({ ...formData, knowledgeRequired: items })}
            />
          </TabsContent>

          <TabsContent value="components">
            <RequirementSection
              title="Hardware components"
              type="COMPONENT"
              items={formData.componentsRequired}
              options={tableComponents}
              onChange={(items) => setFormData({ ...formData, componentsRequired: items })}
            />
          </TabsContent>

          <TabsContent value="tools">
            <RequirementSection
              title="Tools Required"
              type="TOOL"
              items={formData.toolsRequired}
              options={tableTools}
              onChange={(items) => setFormData({ ...formData, toolsRequired: items })}
            />
          </TabsContent>

          <TabsContent value="software">
            <RequirementSection
              title="Software Required"
              type="SOFTWARE"
              items={formData.softwareRequired}
              options={tableSoftware}
              onChange={(items) => setFormData({ ...formData, softwareRequired: items })}
            />
          </TabsContent>

          <TabsContent value="steps">
            <Card>
              <CardHeader>
                <CardTitle>Step by Step Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <TiptapEditor
                  content={formData.stepByStep}
                  onChange={(content) => setFormData({ ...formData, stepByStep: content })}
                  placeholder="Provide step-by-step instructions for this project..."
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="circuit">
            <CircuitDiagramSection
              items={formData.circuitDiagram}
              onChange={(items) => setFormData({ ...formData, circuitDiagram: items })}
            />
          </TabsContent>

          <TabsContent value="code">
            <CodeSnippetSection
              items={formData.codeSnippets}
              onChange={(items) => setFormData({ ...formData, codeSnippets: items })}
            />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
