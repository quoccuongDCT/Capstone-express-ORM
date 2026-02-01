'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface Save {
  id: number;
  user_id: number;
  image_id: number;
  created_at: string;
  title?: string;
  image_url?: string;
  creator_name?: string;
}

export default function SavesPage() {
  const [saves, setSaves] = useState<Save[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSaves = async () => {
      try {
        setLoading(true);
        // Get all users and their saved images
        const usersRes = await fetch('/api/users');
        const users = await usersRes.json();

        let allSaves: Save[] = [];

        for (const user of users) {
          try {
            const savesRes = await fetch(`/api/users/${user.id}?type=saved`);
            const userSaves = await savesRes.json();

            if (Array.isArray(userSaves)) {
              userSaves.forEach((image, idx) => {
                allSaves.push({
                  id: user.id * 1000 + idx,
                  user_id: user.id,
                  image_id: image.id,
                  created_at: new Date().toISOString(),
                  title: image.title,
                  image_url: image.image_url,
                });
              });
            }
          } catch (error) {
            console.error(`Failed to fetch saves for user ${user.id}:`, error);
          }
        }

        setSaves(allSaves);
      } catch (error) {
        console.error('Failed to fetch saves:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSaves();
  }, []);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Saves Management</h1>
        <p className="text-muted-foreground">Monitor saved images</p>
      </div>

      <Card className="bg-card border-border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow className="border-border">
                <TableHead className="text-foreground font-semibold">User ID</TableHead>
                <TableHead className="text-foreground font-semibold">Image</TableHead>
                <TableHead className="text-foreground font-semibold">Image Title</TableHead>
                <TableHead className="text-foreground font-semibold">Saved</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                    Loading...
                  </TableCell>
                </TableRow>
              ) : saves.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                    No saved images found
                  </TableCell>
                </TableRow>
              ) : (
                saves.map((save) => (
                  <TableRow key={`${save.user_id}-${save.image_id}`} className="border-border hover:bg-muted/50 transition-colors">
                    <TableCell className="text-muted-foreground">#{save.user_id}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      #{save.image_id}
                    </TableCell>
                    <TableCell className="text-foreground font-medium">{save.title || 'Untitled'}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {new Date(save.created_at).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
