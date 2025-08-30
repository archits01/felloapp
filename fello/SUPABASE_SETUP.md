# Supabase Authentication Setup

This app uses Supabase for authentication. Follow these steps to set up your Supabase project:

## Setup Steps

1. **Create a Supabase Account**
   - Go to [supabase.com](https://supabase.com)
   - Sign up for a free account

2. **Create a New Project**
   - Click "New Project"
   - Choose your organization
   - Give your project a name (e.g., "fello-app")
   - Choose a database password
   - Select a region close to your users

3. **Get Your Project Credentials**
   - Go to Settings → API
   - Copy your Project URL
   - Copy your public `anon` key

4. **Update the Configuration**
   - Open `lib/supabase.ts`
   - Replace `YOUR_SUPABASE_URL` with your Project URL
   - Replace `YOUR_SUPABASE_ANON_KEY` with your public anon key

5. **Enable Email Authentication**
   - Go to Authentication → Settings
   - Make sure Email authentication is enabled
   - Configure your email templates if needed

## Example Configuration

```typescript
const supabaseUrl = 'https://your-project-ref.supabase.co'
const supabaseAnonKey = 'your-anon-key-here'
```

## Features Implemented

- ✅ User Registration (Sign Up)
- ✅ User Login (Sign In)  
- ✅ Email verification
- ✅ Session management
- ✅ Sign Out functionality
- ✅ Authentication routing

## Usage

1. Users who aren't logged in will be redirected to the auth screen
2. Users can switch between Login and Signup forms
3. After successful login, users are redirected to the main app
4. Users can sign out from the Home screen

## Security Notes

- Never commit your Supabase keys to version control
- Consider using environment variables for production apps
- The anon key is safe to use in client-side code