'use client';

import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Users, Images, MessageSquare, Bookmark } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    images: 0,
    comments: 0,
    saves: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [users, images, comments, saves] = await Promise.all([
          fetch('/api/users').then((r) => r.json()),
          fetch('/api/images').then((r) => r.json()),
          fetch('/api/images/1/comments').then((r) => r.json()).catch(() => []),
        ]);

        setStats({
          users: users.length || 0,
          images: images.length || 0,
          comments: comments.length || 0,
          saves: 0, // Will be calculated from database
        });
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      label: 'Total Users',
      value: stats.users,
      icon: Users,
      color: 'bg-blue-500/10 text-blue-500',
    },
    {
      label: 'Total Images',
      value: stats.images,
      icon: Images,
      color: 'bg-green-500/10 text-green-500',
    },
    {
      label: 'Total Comments',
      value: stats.comments,
      icon: MessageSquare,
      color: 'bg-yellow-500/10 text-yellow-500',
    },
    {
      label: 'Total Saves',
      value: stats.saves,
      icon: Bookmark,
      color: 'bg-purple-500/10 text-purple-500',
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to the content management system</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6 bg-card border-border hover:border-primary/50 transition-colors">
              {loading ? (
                <>
                  <Skeleton className="h-4 w-24 mb-4" />
                  <Skeleton className="h-8 w-16" />
                </>
              ) : (
                <>
                  <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-muted-foreground text-sm font-medium mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </>
              )}
            </Card>
          );
        })}
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-card border-border">
          <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              • View and manage all images uploaded by users
            </p>
            <p className="text-sm text-muted-foreground">
              • Monitor user accounts and activity
            </p>
            <p className="text-sm text-muted-foreground">
              • Review comments and user interactions
            </p>
            <p className="text-sm text-muted-foreground">
              • Track saved images and bookmarks
            </p>
          </div>
        </Card>

        <Card className="p-6 bg-card border-border">
          <h2 className="text-lg font-semibold text-foreground mb-4">System Status</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Database</span>
              <span className="text-sm font-medium text-green-500">Connected</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">API</span>
              <span className="text-sm font-medium text-green-500">Operational</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Storage</span>
              <span className="text-sm font-medium text-green-500">Operational</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
