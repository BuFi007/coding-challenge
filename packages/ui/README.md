# @bu/ui

A collection of customizable and reusable UI components built with Shadcn UI, Radix UI primitives, and Tailwind CSS. This package provides a comprehensive set of components following the latest Neobrutalism design trends.

## Features

- Built on top of Shadcn UI and Radix UI primitives
- Fully customizable with Tailwind CSS
- TypeScript support
- Responsive design with mobile-first approach
- Dark mode support
- Neobrutalism design system

# Notification System Integration Guide

This guide explains how to use our notification system with the Novu Inbox component.

## Overview

Our notification system consists of two main parts:

1. **@bu/notification package**: A wrapper around the Novu API for sending notifications
2. **NotificationInbox component**: A React component that displays notifications

## Setup Requirements

- Environment variables:
  - `NOVU_SECRET_KEY`: Your Novu API key for sending notifications
  - `NEXT_PUBLIC_NOVU_APPLICATION_IDENTIFIER`: Your Novu application identifier for the Inbox component

## Server-Side Implementation (Recommended)

To avoid CORS issues, you should trigger notifications from a server-side API route rather than directly from the client. Here's how:

1. Create an API route in your Next.js app:

```ts
// app/api/notifications/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { trigger, triggerBulk, TriggerEvents } from '@bu/notification';
import { z } from 'zod';

const triggerSchema = z.object({
  name: z.nativeEnum(TriggerEvents),
  workflowId: z.string(),
  payload: z.record(z.any()),
  user: z.object({
    subscriberId: z.string(),
    teamId: z.string(),
    email: z.string().email(),
    fullName: z.string(),
    // Other user fields...
  }),
  // Other notification fields...
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = triggerSchema.parse(body);
    await trigger(validated);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error triggering notification:', error);
    return NextResponse.json(
      { error: 'Failed to trigger notification' },
      { status: 500 }
    );
  }
}
```

2. Call this API route from your client code:

```ts
// Client-side component
async function sendNotification() {
  try {
    const response = await fetch('/api/notifications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: TriggerEvents.InboxNewInApp,
        workflowId: TriggerEvents.InboxNewInApp,
        payload: {
          type: NotificationTypes.Inbox,
          recordId: 'some-id',
          description: 'Notification message',
        },
        user: {
          subscriberId: userId,
          teamId: teamId,
          email: userEmail,
          fullName: userName,
        },
      }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to send notification');
    }
    
    console.log('Notification sent successfully');
  } catch (error) {
    console.error('Error sending notification:', error);
  }
}
```

## Using the Notification Package Directly (Server-side Only)

The `@bu/notification` package provides functions to trigger notifications:

```ts
import { trigger, triggerBulk, TriggerEvents, NotificationTypes } from '@bu/notification';

// Send a single notification
await trigger({
  name: TriggerEvents.InboxNewInApp, // The notification event type
  workflowId: TriggerEvents.InboxNewInApp, // The Novu workflow ID (same as event name)
  payload: {
    type: NotificationTypes.Inbox, // Category of notification
    recordId: 'some-id', // ID to navigate to when clicked
    description: 'New message in your inbox', // Notification text
  },
  user: {
    subscriberId: userId, // User's ID
    teamId: teamId, // Team's ID
    email: userEmail,
    fullName: userName,
  },
});

// Send multiple notifications at once
await triggerBulk([
  {
    name: TriggerEvents.TransactionNewInApp,
    workflowId: TriggerEvents.TransactionNewInApp,
    payload: { /* ... */ },
    user: { /* ... */ },
  },
  // More notifications...
]);
```

## Notification Events and Types

The system supports various notification events:

```ts
// From TriggerEvents enum
TransactionNewInApp = 'transaction_new_in_app'
TransactionsNewInApp = 'transactions_new_in_app'
TransactionNewEmail = 'transaction_new_email'
InboxNewInApp = 'inbox_new_in_app'
MatchNewInApp = 'match_in_app'
InvoicePaidInApp = 'invoice_paid_in_app'
InvoicePaidEmail = 'invoice_paid_email'
InvoiceOverdueInApp = 'invoice_overdue_in_app'
InvoiceOverdueEmail = 'invoice_overdue_email'
```

And notification types:

```ts
// From NotificationTypes enum
Transaction = 'transaction'
Transactions = 'transactions'
Inbox = 'inbox'
Match = 'match'
Invoice = 'invoice'
```

## Using the Notification Inbox Component

The `NotificationInbox` component displays notifications in a popup UI:

```tsx
import { NotificationInbox } from '@/components/notification-inbox';

export function Header({ user, teamId }) {
  // Important: subscriberId format must match what's used in the notification package
  const subscriberId = `${teamId}_${user.id}`;

  const handleNotificationClick = (notification) => {
    // Handle navigation when notification is clicked
    if (notification.payload?.type === 'transaction') {
      router.push(`/transactions/${notification.payload.recordId}`);
    }
    // Handle other notification types...
  };

  return (
    <header>
      {/* Other header content */}
      <NotificationInbox
        subscriberId={subscriberId}
        applicationIdentifier={process.env.NEXT_PUBLIC_NOVU_APPLICATION_IDENTIFIER}
        onNotificationClick={handleNotificationClick}
      />
    </header>
  );
}
```

## Dark Mode Support

The Inbox component supports dark mode:

```tsx
import { dark } from '@novu/nextjs/themes';
import { useTheme } from 'next-themes';

function ThemedInbox({ subscriberId }) {
  const { resolvedTheme } = useTheme();
  
  return (
    <NotificationInbox
      // Other props...
      appearance={{
        baseTheme: resolvedTheme === 'dark' ? dark : undefined,
        // Custom styling...
      }}
    />
  );
}
```

## Multi-Tenancy Support

The system supports multi-tenancy through the `teamId` property:

1. Each subscriber ID is prefixed with the team ID: `${teamId}_${userId}`
2. Each team gets its own notification feed
3. Notifications can be filtered by team

## Subscriber Management

Subscribers are automatically created when you trigger notifications for a user if they don't already exist. However, for more control, you can explicitly create/update subscribers:

```ts
import { Novu } from '@novu/api';

async function createOrUpdateSubscriber(user, teamId) {
  const novu = new Novu({ secretKey: process.env.NOVU_API_KEY });
  
  await novu.subscribers.upsert({
    subscriberId: `${teamId}_${user.id}`,
    email: user.email,
    firstName: user.fullName,
    avatar: user.avatarUrl,
    data: { teamId },
  });
}
```

## Notification Preferences

Users can manage their notification preferences:

```ts
import { getSubscriberPreferences, updateSubscriberPreference } from '@bu/notification';

// Get user preferences
const preferences = await getSubscriberPreferences({
  subscriberId: userId, 
  teamId: teamId,
});

// Update a preference
await updateSubscriberPreference({
  subscriberId: userId,
  teamId: teamId,
  templateId: 'workflow-id',
  type: 'in_app', // or 'email', etc.
  enabled: true,
});
```

## Testing Notifications

When developing, you can add a test button:

```tsx
const sendTestNotification = async () => {
  try {
    const response = await fetch('/api/notifications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: TriggerEvents.InboxNewInApp,
        workflowId: TriggerEvents.InboxNewInApp,
        payload: {
          type: NotificationTypes.Inbox,
          recordId: 'test-id',
          description: 'This is a test notification',
        },
        user: {
          subscriberId: user.id,
          teamId: teamId,
          email: user.email,
          fullName: user.fullName,
        },
      }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to send notification');
    }
  } catch (error) {
    console.error('Error sending test notification:', error);
  }
};

// Add a test button in development mode
{process.env.NODE_ENV === 'development' && (
  <button onClick={sendTestNotification}>
    Test Notification
  </button>
)}
```

## Troubleshooting

If notifications aren't appearing in the inbox:

1. Check that the `subscriberId` format matches between the notification trigger and inbox component
2. Verify your Novu API keys and application identifier
3. Check for errors in the browser console or server logs
4. Verify that workflows in the Novu dashboard are set up correctly
5. If you see CORS errors, make sure you're triggering notifications from a server-side API route