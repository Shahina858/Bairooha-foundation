
'use client';

import { useState } from "react";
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Clock } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

interface StaffMember {
    name: string;
    email: string;
    workingHours: string;
    permissions: string[];
    initials: string;
}

const initialStaffMembers: StaffMember[] = [
  {
    name: 'Admin User',
    email: 'admin@bairuhafoundation.com',
    workingHours: '09:00 - 17:00',
    permissions: ['Dashboard', 'Projects', 'Emergency', 'Payments', 'Donors', 'Staff'],
    initials: 'AU'
  },
  {
    name: 'Priya Nair',
    email: 'priya.nair@bairuhafoundation.com',
    workingHours: '09:00 - 17:00',
    permissions: ['Dashboard', 'Projects', 'Emergency'],
    initials: 'PN'
  },
  {
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@bairuhafoundation.com',
    workingHours: '10:00 - 18:00',
    permissions: ['Dashboard', 'Payments', 'Donors'],
    initials: 'RK'
  },
  {
    name: 'Anu Thomas',
    email: 'anu.thomas@bairuhafoundation.com',
    workingHours: '08:30 - 16:30',
    permissions: ['Dashboard', 'Projects', 'Emergency', 'Payments'],
    initials: 'AT'
  }
];

const ALL_PERMISSIONS = ['Dashboard', 'Projects', 'Emergency', 'Payments', 'Donors', 'Staff'];

const defaultNewStaff = {
  name: '',
  email: '',
  workingHours: '09:00-17:00',
  permissions: [] as string[],
  initials: ''
};

export default function AdminStaffPage() {
  const [staffMembers, setStaffMembers] = useState<StaffMember[]>(initialStaffMembers);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [editedStaff, setEditedStaff] = useState<Partial<StaffMember>>({});
  const [newStaff, setNewStaff] = useState<Omit<StaffMember, 'initials'>>({
    name: '',
    email: '',
    workingHours: '09:00-17:00',
    permissions: []
  });
  const { toast } = useToast();

  const handleEditClick = (staff: StaffMember) => {
    setSelectedStaff(staff);
    const [start, end] = staff.workingHours.split(' - ');
    setEditedStaff({ ...staff, workingHours: `${start}-${end}` });
    setIsEditDialogOpen(true);
  };

  const handleSaveChanges = () => {
    if (!selectedStaff) return;

    setStaffMembers(staffMembers.map(staff => 
      staff.email === selectedStaff.email ? { ...staff, ...editedStaff, workingHours: (editedStaff.workingHours as string).replace('-', ' - ') } as StaffMember : staff
    ));

    toast({
        title: "Staff Updated",
        description: `Permissions for ${selectedStaff.name} have been updated.`,
    });

    setIsEditDialogOpen(false);
    setSelectedStaff(null);
    setEditedStaff({});
  };

  const handlePermissionChange = (permission: string, checked: boolean, context: 'edit' | 'add') => {
    if (context === 'edit') {
        setEditedStaff(prev => {
            const currentPermissions = prev.permissions || [];
            const newPermissions = checked
            ? [...currentPermissions, permission]
            : currentPermissions.filter(p => p !== permission);
            return { ...prev, permissions: newPermissions };
        });
    } else {
        setNewStaff(prev => {
            const currentPermissions = prev.permissions || [];
            const newPermissions = checked
            ? [...currentPermissions, permission]
            : currentPermissions.filter(p => p !== permission);
            return { ...prev, permissions: newPermissions };
        });
    }
  };

  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length > 1) {
        return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  }

  const handleSaveNewStaff = () => {
    if (!newStaff.name || !newStaff.email) {
      toast({
        title: "Missing Information",
        description: "Please enter a name and email for the new staff member.",
        variant: "destructive"
      });
      return;
    }
    const staffToAdd: StaffMember = {
        ...newStaff,
        initials: getInitials(newStaff.name),
        workingHours: (newStaff.workingHours).replace('-', ' - ')
    };
    setStaffMembers(prev => [staffToAdd, ...prev]);
    toast({
        title: "Staff Added",
        description: `${newStaff.name} has been added to the staff list.`,
    });
    setNewStaff(defaultNewStaff as Omit<StaffMember, 'initials'>);
    setIsAddDialogOpen(false);
  }

  return (
    <>
      <div className="py-12 md:py-16 px-4 md:px-8">
          <div className="flex items-center justify-between mb-8">
              <div className="space-y-1">
                  <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight font-headline">
                      Staff Management
                  </h1>
                  <p className="text-muted-foreground">
                      View, add, and manage staff members and their access control.
                  </p>
              </div>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                      <Plus className="mr-2 h-4 w-4" /> Add New Staff
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                        <DialogTitle>Add New Staff Member</DialogTitle>
                        <DialogDescription>
                            Assign permissions and working hours to control access levels.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-6 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="new-name" className="text-right">Name</Label>
                            <Input id="new-name" value={newStaff.name} onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })} className="col-span-3" placeholder="John Doe" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="new-email" className="text-right">Email</Label>
                            <Input id="new-email" value={newStaff.email} onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })} className="col-span-3" placeholder="john.doe@example.com" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                        <Label className="text-right">Hours</Label>
                        <div className="col-span-3 grid grid-cols-2 gap-2">
                            <div className="relative">
                                <Input type="time" value={(newStaff.workingHours).split('-')[0]} onChange={(e) => setNewStaff({...newStaff, workingHours: `${e.target.value}-${(newStaff.workingHours).split('-')[1]}`})} />
                            </div>
                            <div className="relative">
                                <Input type="time" value={(newStaff.workingHours).split('-')[1]} onChange={(e) => setNewStaff({...newStaff, workingHours: `${(newStaff.workingHours).split('-')[0]}-${e.target.value}`})} />
                            </div>
                        </div>
                        </div>
                        <div className="grid grid-cols-4 items-start gap-4">
                            <Label className="text-right pt-2">Permissions</Label>
                            <div className="col-span-3 grid grid-cols-2 gap-4">
                                {ALL_PERMISSIONS.map(permission => (
                                <div key={`new-${permission}`} className="flex items-center space-x-2">
                                    <Checkbox 
                                        id={`new-perm-${permission}`} 
                                        checked={newStaff.permissions.includes(permission)}
                                        onCheckedChange={(checked) => handlePermissionChange(permission, !!checked, 'add')}
                                    />
                                    <label htmlFor={`new-perm-${permission}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                        {permission}
                                    </label>
                                </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button onClick={handleSaveNewStaff}>Add Staff</Button>
                    </DialogFooter>
                </DialogContent>
              </Dialog>
          </div>
          <Card>
              <CardHeader>
                  <CardTitle>All Staff</CardTitle>
                  <CardDescription>A list of all staff members in your organization.</CardDescription>
              </CardHeader>
              <CardContent>
                  <Table>
                      <TableHeader>
                          <TableRow>
                              <TableHead>Name</TableHead>
                              <TableHead>Email</TableHead>
                              <TableHead>Working Hours</TableHead>
                              <TableHead>Permissions</TableHead>
                              <TableHead className="text-right">Actions</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {staffMembers.map((staff) => (
                              <TableRow key={staff.email}>
                                  <TableCell>
                                      <div className="flex items-center gap-3">
                                          <Avatar>
                                              <AvatarFallback>{staff.initials}</AvatarFallback>
                                          </Avatar>
                                          <span className="font-medium">{staff.name}</span>
                                      </div>
                                  </TableCell>
                                  <TableCell>{staff.email}</TableCell>
                                  <TableCell>{staff.workingHours}</TableCell>
                                  <TableCell>
                                      <div className="flex flex-wrap gap-1">
                                          {staff.permissions.map(permission => (
                                              <Badge key={permission} variant="secondary">{permission}</Badge>
                                          ))}
                                      </div>
                                  </TableCell>
                                  <TableCell className="text-right">
                                      <Button variant="ghost" size="sm" onClick={() => handleEditClick(staff)}>Edit</Button>
                                  </TableCell>
                              </TableRow>
                          ))}
                      </TableBody>
                  </Table>
              </CardContent>
          </Card>
      </div>
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Staff Member</DialogTitle>
            <DialogDescription>
              Assign permissions and working hours to control access levels.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Name</Label>
              <Input id="name" value={editedStaff.name || ''} onChange={(e) => setEditedStaff({ ...editedStaff, name: e.target.value })} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">Email</Label>
              <Input id="email" value={editedStaff.email || ''} onChange={(e) => setEditedStaff({ ...editedStaff, email: e.target.value })} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Hours</Label>
              <div className="col-span-3 grid grid-cols-2 gap-2">
                <div className="relative">
                    <Input type="time" value={(editedStaff.workingHours || '--').split('-')[0]} onChange={(e) => setEditedStaff({...editedStaff, workingHours: `${e.target.value}-${(editedStaff.workingHours || '--').split('-')[1]}`})} />
                </div>
                <div className="relative">
                    <Input type="time" value={(editedStaff.workingHours || '--').split('-')[1]} onChange={(e) => setEditedStaff({...editedStaff, workingHours: `${(editedStaff.workingHours || '--').split('-')[0]}-${e.target.value}`})} />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-4 items-start gap-4">
              <Label className="text-right pt-2">Permissions</Label>
              <div className="col-span-3 grid grid-cols-2 gap-4">
                {ALL_PERMISSIONS.map(permission => (
                  <div key={permission} className="flex items-center space-x-2">
                    <Checkbox 
                        id={`perm-${permission}`} 
                        checked={editedStaff.permissions?.includes(permission)}
                        onCheckedChange={(checked) => handlePermissionChange(permission, !!checked, 'edit')}
                    />
                    <label htmlFor={`perm-${permission}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        {permission}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
