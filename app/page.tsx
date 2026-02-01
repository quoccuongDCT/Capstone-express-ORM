'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Images, Users, MessageSquare, Bookmark, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-foreground">ImageApp</h1>
          <Link href="/admin">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
              Admin Panel
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-foreground mb-6">
            Content Management System
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Manage your image collection, users, comments, and saved items with a powerful admin dashboard.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/admin">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
                Go to Admin Dashboard
              </Button>
            </Link>
            <Button variant="outline" className="border-border text-foreground hover:bg-muted px-8 py-6 text-lg bg-transparent">
              View Documentation
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h3 className="text-3xl font-bold text-foreground mb-12 text-center">Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Images,
              title: 'Image Management',
              description: 'Upload, organize, and manage all your images in one place.',
              color: 'bg-blue-500/10 text-blue-500',
            },
            {
              icon: Users,
              title: 'User Management',
              description: 'Monitor and manage all registered users in your system.',
              color: 'bg-green-500/10 text-green-500',
            },
            {
              icon: MessageSquare,
              title: 'Comments',
              description: 'Review and moderate user comments on images.',
              color: 'bg-yellow-500/10 text-yellow-500',
            },
            {
              icon: Bookmark,
              title: 'Saved Collections',
              description: 'Track and manage saved images and user bookmarks.',
              color: 'bg-purple-500/10 text-purple-500',
            },
          ].map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="p-6 bg-card border-border hover:border-primary/50 transition-all">
                <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h4>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* API Endpoints Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h3 className="text-3xl font-bold text-foreground mb-12 text-center">API Endpoints</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6 bg-card border-border">
            <h4 className="text-lg font-semibold text-foreground mb-4">Authentication</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="font-mono">POST /api/auth/register</li>
              <li className="font-mono">POST /api/auth/login</li>
            </ul>
          </Card>

          <Card className="p-6 bg-card border-border">
            <h4 className="text-lg font-semibold text-foreground mb-4">Images</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="font-mono">GET /api/images</li>
              <li className="font-mono">POST /api/images</li>
              <li className="font-mono">GET /api/images/[id]</li>
              <li className="font-mono">DELETE /api/images/[id]</li>
            </ul>
          </Card>

          <Card className="p-6 bg-card border-border">
            <h4 className="text-lg font-semibold text-foreground mb-4">Users</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="font-mono">GET /api/users</li>
              <li className="font-mono">GET /api/users/[id]</li>
              <li className="font-mono">GET /api/users/[id]?type=created</li>
              <li className="font-mono">GET /api/users/[id]?type=saved</li>
            </ul>
          </Card>

          <Card className="p-6 bg-card border-border">
            <h4 className="text-lg font-semibold text-foreground mb-4">Comments & Saves</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="font-mono">GET /api/images/[id]/comments</li>
              <li className="font-mono">POST /api/images/[id]/comments</li>
              <li className="font-mono">POST /api/images/[id]/saves</li>
              <li className="font-mono">DELETE /api/images/[id]/saves</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Card className="p-12 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/50">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-foreground mb-4">Ready to Get Started?</h3>
            <p className="text-lg text-muted-foreground mb-8">
              Access the admin dashboard to manage your entire image application.
            </p>
            <Link href="/admin">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg">
                Open Admin Dashboard
              </Button>
            </Link>
          </div>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-muted-foreground text-sm">
          <p>© 2024 ImageApp. Content Management System built with Next.js and MySQL.</p>
        </div>
      </footer>
    </div>
  );
}
