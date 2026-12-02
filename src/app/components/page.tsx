'use client'

import React, { useState } from 'react'
import { LiteShell } from '@/components/lite-shell'
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  CardBody,
  CardHeader,
  Input,
  Modal,
  PageHeader,
  Progress,
  Switch,
  useToast,
} from '@/components/ui'

export default function LiteComponentsPage() {
  const { toast } = useToast()
  const [modalOpen, setModalOpen] = useState(false)
  const [enabled, setEnabled] = useState(true)

  return (
    <LiteShell>
      <div className="space-y-6">
        <PageHeader
          title="Core UI Components"
          description="Clean Tailwind CSS v4 + TypeScript primitives included free in Ashlar Prime Lite."
          actions={
            <Button variant="primary" size="sm" onClick={() => setModalOpen(true)}>
              Open Modal
            </Button>
          }
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <Card>
            <CardHeader title="Buttons & Badges" />
            <CardBody className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="soft">Soft</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="danger">Danger</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge tone="primary" dot>Primary</Badge>
                <Badge tone="success" dot>Active</Badge>
                <Badge tone="warning" dot>Pending</Badge>
                <Badge tone="danger" dot>Alert</Badge>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader
              title="Forms, Alerts & Toasts"
              action={
                <Button
                  variant="soft"
                  size="xs"
                  onClick={() => toast({ title: 'Hello from Ashlar Prime Lite!', tone: 'success' })}
                >
                  Trigger Toast
                </Button>
              }
            />
            <CardBody className="space-y-3.5">
              <div className="flex items-center gap-3">
                <Input placeholder="Workspace name..." />
                <Avatar name="Elena Rostova" size="md" status="online" />
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium">Live telemetry</span>
                <Switch checked={enabled} onCheckedChange={setEnabled} />
              </div>
              <Progress value={78} />
              <Alert tone="info" title="Want 100+ components, 10 layouts & 10 full apps?">
                Check out the live Ashlar Prime Pro preview at ashlarprime.ohgotit.com.
              </Alert>
            </CardBody>
          </Card>
        </div>

        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Accessible Modal Primitive"
          footer={
            <Button variant="primary" size="sm" onClick={() => setModalOpen(false)}>
              Close
            </Button>
          }
        >
          <p className="text-sm text-[var(--ap-text-secondary)]">
            Supports backdrop click dismissal, Escape key handling, and light/dark CSS variables.
          </p>
        </Modal>
      </div>
    </LiteShell>
  )
}
