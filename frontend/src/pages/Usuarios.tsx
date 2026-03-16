import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { usersApi } from "@/api/users";
import { PageHeader } from "@/components/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { Select } from "@/components/ui/Select";
import { Table, TableCell, TableHead, TableRow, TableWrapper } from "@/components/ui/Table";
import { formatRole } from "@/utils/formatters";

export function Usuarios() {
  const [role, setRole] = useState("");
  const usersQuery = useQuery({
    queryKey: ["users", role],
    queryFn: () => usersApi.list(role ? { role } : undefined)
  });

  const users = usersQuery.data?.data ?? [];

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="Admin"
        title="Users and access"
        description="Review role assignments, account status, and organization access in a dense product-style table."
        actions={
          <div className="w-[220px]">
            <Select value={role} onChange={(event) => setRole(event.target.value)}>
              <option value="">All roles</option>
              <option value="admin">Admin</option>
              <option value="coach">Coach</option>
              <option value="player">Player</option>
              <option value="nutritionist">Nutritionist</option>
              <option value="medical_staff">Medical staff</option>
            </Select>
          </div>
        }
      />

      <TableWrapper>
        <Table>
          <thead>
            <tr>
              <TableHead>User</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Status</TableHead>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <div>
                    <p className="font-medium text-primary">{user.full_name}</p>
                    <p className="mt-1 text-[12px] text-secondary">{user.email}</p>
                  </div>
                </TableCell>
                <TableCell>{formatRole(user.role)}</TableCell>
                <TableCell>{user.phone || "-"}</TableCell>
                <TableCell>
                  <Badge variant={user.active ? "success" : "danger"}>{user.active ? "Active" : "Inactive"}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </tbody>
        </Table>
      </TableWrapper>
    </section>
  );
}
