/**
 * Beige and lavender professional color palette with proper contrast ratios
 */

const tintColorLight = '#6B46C1'; // Lavender for primary actions
const tintColorDark = '#E8E5E0'; // Light beige for dark mode

export const Colors = {
  light: {
    text: '#2D2A26', // Darker beige-brown for better contrast
    background: '#F5F1EB', // Warm beige background
    tint: tintColorLight, // Lavender primary
    icon: '#6B5B47', // Darker beige for icons
    tabIconDefault: '#9B8B7A', // Muted beige for inactive tabs
    tabIconSelected: tintColorLight, // Lavender for active tabs
    surface: '#FFFFFF', // Pure white for cards/inputs
    border: '#D6CFC4', // Darker beige border for better visibility
    muted: '#F9F6F1', // Very light beige for disabled states
    accent: '#7C3AED', // Stronger lavender for accent actions
    success: '#059669', // Green with better contrast
    warning: '#D97706', // Orange with better contrast  
    danger: '#DC2626', // Red with better contrast
    card: '#FEFDFB', // Off-white for cards
    primary: '#6B46C1', // Main lavender
    secondary: '#8B7C6B', // Muted beige-brown for secondary text
    disabled: '#E6DDD4', // Light beige for disabled backgrounds
    disabledText: '#A8998A', // Muted text for disabled states
  },
  dark: {
    text: '#E8E5E0', // Light beige text
    background: '#1C1A17', // Dark warm brown
    tint: tintColorDark, // Light beige for dark mode
    icon: '#B5A897', // Light beige for icons
    tabIconDefault: '#8B7C6B', // Muted beige for inactive tabs
    tabIconSelected: '#C8B8A8', // Lighter beige for active tabs
    surface: '#2A2622', // Dark beige surface
    border: '#3D3832', // Dark border
    muted: '#252218', // Very dark beige for muted elements
    accent: '#8B5CF6', // Lighter lavender for dark mode
    success: '#10B981', // Brighter green for dark mode
    warning: '#F59E0B', // Brighter orange for dark mode
    danger: '#EF4444', // Brighter red for dark mode
    card: '#242118', // Dark card background
    primary: '#A78BFA', // Lighter lavender for dark mode
    secondary: '#9B8B7A', // Muted beige for secondary text
    disabled: '#3D3832', // Dark disabled background
    disabledText: '#6B5B47', // Muted text for disabled states
  },
};
