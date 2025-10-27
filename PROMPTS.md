# AI Prompts Documentation

## **1. Initial Setup**

### **i. Context:**
This prompt was used to define the requirements for creating the Anime Search App. It helped establish the initial structure and guided the development process to ensure all technical and functional requirements were met. This save so much time as I only have to make sure everything are according to the project requirements.

### **ii. Prompt:**
Help me create a mini React project with these requirements in mind:

**Technical Requirements**

**Core Stack:**

- React 18 or higher
- React hooks only (no class components)
- TypeScript
- react-router-dom for navigation
- Redux for state management
- UI library of your choice
- Single Page App only (no Next.js)

**Functionality:**

- Server-side pagination on the search page
- Instant search with debouncing (see details below)
- Must use redux for state management

**Instant Search Implementation**

The search bar should work without requiring users to press Enter or click a button:

- Debounce API calls to 250ms intervals to avoid excessive requests
- Cancel any in-flight API requests if the user continues typing
- This prevents making calls on every keystroke while keeping search responsive

### **iii. Result:**

Search Page
![Search Page](images/search-page.png)

Search Page Results
![Search Page Results](images/search-page-results.png)

Anime Details Page
![Anime Details Page](images/anime-details-page.png)

## **2. Add Comments to Code**

### **i. Context:**
After adjusting some of the functions to fit the technical requirements better, I find it hard to navigate the whole project without understanding what some functions do. So, this prompt was used to request adding comments to the codebase to explain the project structure and functionality. The focus was on key files like components, pages, services, store, and utils. This ensures better understanding and maintainability of the project.

### **ii. Prompt:**
Add comments on important codes for me to understand the whole project structure.

### **iii. Result:**
Comments were added to the codebase, explaining the purpose and functionality of key files and sections. This improved the overall clarity and documentation of the project.

## **3. Add Skeleton Loader**

### **i. Context:**
To improve the user experience, a skeleton loader was added to the project. This loader provides a visual placeholder while data is being fetched, ensuring the interface remains responsive and visually appealing during loading states.

### **ii. Prompt:**
Create a skeleton loader component and apply it to the project. The loader should be reusable and styled to match the app's design. It should be displayed on the search results page while data is being fetched.

### **iii. Result:**
A reusable `SkeletonLoader` component was created and integrated into the search results page. The loader is displayed whenever the app is fetching data, providing a smooth and polished user experience. I will also adjust the component to make improvements to the UI.

## **4. Apply Color Palette**

### **i. Context:**
After working on the UI for a while, I find the colour boring so I try to find a good colour palette to ensure a consistent and visually appealing design throughout the project.

### **ii. Prompt:**
Apply the following color palette to the project:

#040409 - Very dark navy (background)
#050e39 - Dark navy (cards/surfaces and overlays)
#061558 - Medium dark blue (secondary actions)
#0e267d - Medium blue (gradients and hover states)
#2f4eae - Lighter blue (primary actions)

Ensure these colors are used consistently across the app for backgrounds, buttons, links, and other UI elements.

### **iii. Result:**
The color palette was successfully integrated into the project. The app now has a cohesive and modern design, with consistent use of the defined colors for various UI elements.

## Other Prompts

### **i. Context:**
Sometimes, I need to understand what specific functions in the codebase do. So, I will ask the AI for a detailed explanation of the functionality of a particular function or section of code if I need to.

### **ii. Prompt:**
Explain what the function `<function_name>` does in the codebase.

### **iii. Result:**
The AI provides a detailed explanation of the function, making it easier to understand its role and functionality within the project.