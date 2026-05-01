import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/store/authStore";
import { userService } from "@/lib/api/services";
import { toast } from "sonner";
import { Save } from "lucide-react";

export default function ProfilePage() {
  const { user, updateUserLocal } = useAuthStore();
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "" });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const r = await userService.updateProfile(form);
      updateUserLocal(r.data);
      toast.success("Profile updated");
    } catch (e) { toast.error(e?.message || "Failed"); }
    setBusy(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 lg:px-8 py-10" data-testid="profile-page">
      <p className="label-eyebrow text-primary">◇ Profile</p>
      <h1 className="mt-2 font-display text-3xl lg:text-4xl">Account & profile</h1>

      <div className="mt-8 bg-card border border-border rounded-2xl p-6 flex items-center gap-5">
        <Avatar className="w-16 h-16">
          <AvatarFallback className="bg-primary text-primary-foreground text-xl font-semibold">
            {(user?.name || "?")[0]}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h3 className="font-display text-2xl">{user?.name}</h3>
          <p className="text-sm text-muted-foreground">{user?.email}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Badge>{user?.role}</Badge>
            {user?.role === "BUYER" && (
              <Badge variant={user?.kycStatus === "VERIFIED" ? "default" : "outline"} className={user?.kycStatus === "VERIFIED" ? "bg-secondary text-secondary-foreground" : ""}>
                KYC: {user?.kycStatus}
              </Badge>
            )}
          </div>
        </div>
      </div>

      <form onSubmit={save} className="mt-6 bg-card border border-border rounded-2xl p-6 space-y-4" data-testid="profile-form">
        <div>
          <Label htmlFor="p-name">Full name</Label>
          <Input id="p-name" value={form.name} onChange={set("name")} className="mt-1.5 h-11" data-testid="profile-name" />
        </div>
        <div>
          <Label htmlFor="p-phone">Phone</Label>
          <Input id="p-phone" value={form.phone} onChange={set("phone")} className="mt-1.5 h-11" data-testid="profile-phone" />
        </div>
        <Button type="submit" disabled={busy} data-testid="profile-save">
          <Save className="w-4 h-4 mr-1.5" />Save changes
        </Button>
      </form>
    </div>
  );
}
