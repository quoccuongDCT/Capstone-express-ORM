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

interface Comment {
  id: number;
  content: string;
  author_name: string;
  author_email: string;
  image_id: number;
  created_at: string;
}

export default function CommentsPage() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        setLoading(true);
        // Fetch comments from all images - for simplicity, we'll aggregate them
        const imagesRes = await fetch('/api/images');
        const images = await imagesRes.json();

        let allComments: Comment[] = [];
        for (const image of images) {
          const commentsRes = await fetch(`/api/images/${image.id}/comments`);
          const imageComments = await commentsRes.json();
          allComments = [...allComments, ...imageComments];
        }

        setComments(allComments.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()));
      } catch (error) {
        console.error('Failed to fetch comments:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, []);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Comments Management</h1>
        <p className="text-muted-foreground">Monitor all user comments</p>
      </div>

      <Card className="bg-card border-border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow className="border-border">
                <TableHead className="text-foreground font-semibold">Author</TableHead>
                <TableHead className="text-foreground font-semibold">Comment</TableHead>
                <TableHead className="text-foreground font-semibold">Image ID</TableHead>
                <TableHead className="text-foreground font-semibold">Posted</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                    Loading...
                  </TableCell>
                </TableRow>
              ) : comments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                    No comments found
                  </TableCell>
                </TableRow>
              ) : (
                comments.map((comment) => (
                  <TableRow key={comment.id} className="border-border hover:bg-muted/50 transition-colors">
                    <TableCell className="text-foreground font-medium">
                      <div>{comment.author_name}</div>
                      <div className="text-xs text-muted-foreground">{comment.author_email}</div>
                    </TableCell>
                    <TableCell className="text-muted-foreground max-w-md truncate">
                      {comment.content}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      #{comment.image_id}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {new Date(comment.created_at).toLocaleDateString()}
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
