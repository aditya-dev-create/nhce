import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useGetIdentityStatus, useSubmitIdentity, getGetIdentityStatusQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, ShieldCheck, ShieldAlert, UploadCloud, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

const formSchema = z.object({
  documentType: z.string().min(1, "Document type is required"),
  documentName: z.string().min(1, "Please select a file"),
});

export default function Identity() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [fakeFile, setFakeFile] = useState<File | null>(null);

  const { data: identity, isLoading } = useGetIdentityStatus({
    query: { queryKey: getGetIdentityStatusQueryKey() }
  });

  const submitIdentity = useSubmitIdentity();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      documentType: "passport",
      documentName: "",
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setFakeFile(file);
      form.setValue("documentName", file.name);
      form.clearErrors("documentName");
    }
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    submitIdentity.mutate({ data: values }, {
      onSuccess: (data) => {
        toast({
          title: "Documents submitted",
          description: "Your identity verification is now pending review.",
        });
        queryClient.setQueryData(getGetIdentityStatusQueryKey(), data);
      }
    });
  };

  if (isLoading) {
    return (
      <div className="w-full h-[80vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const isVerified = identity?.status === 'verified';
  const isPending = identity?.status === 'pending';

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Identity Verification</h1>
        <p className="text-muted-foreground mt-1">Comply with global KYC/AML regulations to unlock unlimited transfers.</p>
      </div>

      {isVerified ? (
        <Card className="border-emerald-500/20 bg-emerald-500/5">
          <CardContent className="flex flex-col items-center text-center py-12">
            <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6">
              <ShieldCheck className="w-10 h-10 text-emerald-500" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Identity Verified</h2>
            <p className="text-muted-foreground max-w-md">
              Your account is fully verified. You have access to unlimited global transfers and priority settlement.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 w-full max-w-sm">
              <div className="bg-card border border-border rounded-lg p-4 text-left">
                <div className="text-xs text-muted-foreground mb-1">Document Type</div>
                <div className="font-medium capitalize">{identity.documentType || 'Passport'}</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4 text-left">
                <div className="text-xs text-muted-foreground mb-1">Verified On</div>
                <div className="font-medium">
                  {identity.verifiedAt ? format(new Date(identity.verifiedAt), "MMM d, yyyy") : 'Recently'}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : isPending ? (
        <Card className="border-amber-500/20 bg-amber-500/5">
          <CardContent className="flex flex-col items-center text-center py-12">
            <div className="w-20 h-20 bg-amber-500/20 rounded-full flex items-center justify-center mb-6">
              <Loader2 className="w-10 h-10 text-amber-500 animate-spin" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Verification Pending</h2>
            <p className="text-muted-foreground max-w-md mb-6">
              Your documents are currently being reviewed by our compliance team. This usually takes less than 24 hours.
            </p>
            <div className="text-sm bg-card border border-border px-4 py-2 rounded-full inline-flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-muted-foreground" />
              Submitted {identity.submittedAt ? format(new Date(identity.submittedAt), "MMM d, yyyy") : 'Recently'}
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardHeader>
                <CardTitle>Submit Documents</CardTitle>
                <CardDescription>Upload a government-issued ID to verify your identity.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="documentType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Document Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select document type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="passport">Passport</SelectItem>
                          <SelectItem value="national_id">National ID Card</SelectItem>
                          <SelectItem value="drivers_license">Driver's License</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="documentName"
                  render={() => (
                    <FormItem>
                      <FormLabel>Upload Document</FormLabel>
                      <FormControl>
                        <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:bg-secondary/50 transition-colors cursor-pointer relative group">
                          <input 
                            type="file" 
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                            onChange={handleFileChange}
                            accept="image/jpeg,image/png,application/pdf"
                          />
                          {fakeFile ? (
                            <div className="flex flex-col items-center">
                              <CheckCircle2 className="w-10 h-10 text-primary mb-2" />
                              <span className="font-medium text-primary">{fakeFile.name}</span>
                              <span className="text-xs text-muted-foreground mt-1">{(fakeFile.size / 1024 / 1024).toFixed(2)} MB</span>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center">
                              <UploadCloud className="w-10 h-10 text-muted-foreground mb-2 group-hover:text-primary transition-colors" />
                              <span className="font-medium">Click to upload or drag and drop</span>
                              <span className="text-xs text-muted-foreground mt-1">JPG, PNG or PDF (max. 10MB)</span>
                            </div>
                          )}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter className="bg-secondary/30 pt-6 rounded-b-xl border-t border-border">
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={submitIdentity.isPending || !fakeFile}
                >
                  {submitIdentity.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Submit for Verification
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
      )}
    </div>
  );
}
