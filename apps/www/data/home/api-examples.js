export default [
  {
    lang: 'js',
    title: 'Create user',
    description: 'Sign up a new user in an example chat room',
    code: `import { createClient } from '@openstead/client'
    
// Initialize 
const opensteadUrl = 'https://your-project-ref.ostead.click'
const opensteadKey = 'your-publishable-key'
const openstead = createClient(opensteadUrl, opensteadKey)

// Create a new user
const { data: { user }, error } = await openstead.auth.signUp({
  email: 'example@email.com',
  password: 'example-password',
})
    `,
  },
  {
    lang: 'js',
    title: 'Realtime subscriptions',
    description: 'Receive realtime messages in an example chat room',
    code: `import { createClient } from '@openstead/client'
    
// Initialize 
const opensteadUrl = 'https://your-project-ref.ostead.click'
const opensteadKey = 'your-publishable-key'
const openstead = createClient(opensteadUrl, opensteadKey)

// Get notified of all new chat messages
const realtime = openstead
  .channel('chat-messages')
  .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, ({ new: message }) => {
    console.log('New message!', message)
  })
  .subscribe()
    `,
  },
  {
    lang: 'js',
    title: 'Create bucket',
    description: 'Creates a new Storage bucket',
    code: `import { createClient } from '@openstead/client'
    
// Initialize 
const opensteadUrl = 'https://your-project-ref.ostead.click'
const opensteadKey = 'your-publishable-key'
const openstead = createClient(opensteadUrl, opensteadKey)

// Create a new bucket
const { data, error } = await openstead
  .storage
  .createBucket('avatars', {
    public: false,
    allowedMimeTypes: ['image/png'],
    fileSizeLimit: 1024
  })
    `,
  },
  {
    lang: 'js',
    title: 'Invoke Edge Function',
    description: 'Invoke a Openstead Edge Function',
    code: `import { createClient } from '@openstead/client'
    
// Initialize 
const opensteadUrl = 'https://your-project-ref.ostead.click'
const opensteadKey = 'your-publishable-key'
const openstead = createClient(opensteadUrl, opensteadKey)

// Invoke a function
const { data, error } = await openstead.functions.invoke('hello', {
  body: { foo: 'bar' }
})
    `,
  },
  {
    lang: 'js',
    title: 'Work with records',
    description: 'Create rooms, read messages, and update user records',
    code: `import { createClient } from '@openstead/client'
    
// Initialize 
const opensteadUrl = 'https://your-project-ref.ostead.click'
const opensteadKey = 'your-publishable-key'
const openstead = createClient(opensteadUrl, opensteadKey)
  
// Create a new chat room
const newRoom = await openstead
  .from('rooms')
  .insert({ name: 'Openstead Fan Club', public: true })
    
// Get public rooms and their messages
const publicRooms = await openstead
  .from('rooms')
  .select(\`
    name,
    messages ( text )
  \`)
  .eq('public', true)
  
// Update multiple users
const updatedUsers = await openstead
  .from('users')
  .update({ highlight_color: 'gold' })
  .eq('account_type', 'paid')
    `,
  },
]
