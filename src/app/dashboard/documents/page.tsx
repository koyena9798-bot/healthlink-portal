"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { medicalDocuments as initialMedicalDocuments } from "@/lib/data";
import { MedicalDocument } from "@/lib/types";
import { Download, FileText, Upload } from "lucide-react";

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<MedicalDocument[]>(initialMedicalDocuments.slice(0, 8));
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newDocumentTitle, setNewDocumentTitle] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleUpload = () => {
    if (!newDocumentTitle || !selectedFile) {
      // Basic validation
      alert("Please provide a title and select a file.");
      return;
    }

    const newDocument: MedicalDocument = {
      id: `doc-rec${documents.length + 1}`,
      patientId: "pat1", // Assuming for the current patient
      title: newDocumentTitle,
      type: "Lab Report", // Defaulting type for simplicity
      uploadDate: new Date().toISOString(),
      fileUrl: "#", // Placeholder URL
    };

    setDocuments((prevDocs) => [newDocument, ...prevDocs]);
    setIsDialogOpen(false);
    setNewDocumentTitle("");
    setSelectedFile(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-headline">Medical Documents</h1>
          <p className="text-muted-foreground">
            View and manage your uploaded reports and prescriptions.
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="mr-2 h-4 w-4" />
              Upload Document
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Upload Document</DialogTitle>
              <DialogDescription>
                Add a new medical document to your records.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right">
                  Title
                </Label>
                <Input
                  id="title"
                  value={newDocumentTitle}
                  onChange={(e) => setNewDocumentTitle(e.target.value)}
                  className="col-span-3"
                  placeholder="e.g., Blood Test Results"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="file" className="text-right">
                  File
                </Label>
                <Input
                  id="file"
                  type="file"
                  onChange={(e) =>
                    setSelectedFile(e.target.files ? e.target.files[0] : null)
                  }
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={handleUpload}>
                Upload
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {documents.map((doc) => (
          <Card key={doc.id}>
            <CardHeader className="flex-row items-start gap-4 space-y-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                <FileText className="h-6 w-6 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-base">{doc.title}</CardTitle>
                <CardDescription>{doc.type}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Uploaded on {new Date(doc.uploadDate).toLocaleDateString()}
              </p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm" className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
