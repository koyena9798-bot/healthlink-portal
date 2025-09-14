import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { medicalRecords } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function MedicalHistoryPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Medical History</CardTitle>
        <CardDescription>
          A complete record of all past treatments, prescriptions, and reports.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Doctor</TableHead>
              <TableHead>Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {medicalRecords.slice(0, 15).map((record) => (
              <TableRow key={record.id}>
                <TableCell className="font-medium">
                  {new Date(record.date).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn(
                        record.type === "Treatment" && "border-blue-500 text-blue-500",
                        record.type === "Prescription" && "border-purple-500 text-purple-500",
                        record.type === "Report" && "border-green-500 text-green-500",
                    )}
                  >
                    {record.type}
                  </Badge>
                </TableCell>
                <TableCell>{record.title}</TableCell>
                <TableCell>{record.doctor.name}</TableCell>
                <TableCell className="max-w-[300px] truncate">
                  {record.details}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
