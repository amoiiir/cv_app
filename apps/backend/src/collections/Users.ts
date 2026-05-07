import type { CollectionConfig } from 'payload';

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'role', 'updatedAt'],
  },
  access: {
    read: ({ req }) => Boolean(req.user),
    create: () => true,
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'frontend',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Frontend User', value: 'frontend' },
      ],
    },
    {
      name: 'fullName',
      type: 'text',
      required: true,
    },
  ],
};
