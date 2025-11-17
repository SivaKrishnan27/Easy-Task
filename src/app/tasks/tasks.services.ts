import { Injectable } from "@angular/core";
import { type NewTaskData } from "./task/task.module";

@Injectable({providedIn:'root'})
export class TasksServices {
     private tasks = [
    {
      id: 't1',
      userId: 'u1',
      title: 'Master Angular',
      summary: 'Learn all the basic and advanced features of Angular & how to apply them.',
      dueDate: '2025-12-31' 
    },
    {
      id: 't2',
      userId: 'u2',
      title: 'Build first prototype',
      summary: 'Build a first prototype of the online shop website.',
      dueDate: '2025-05-31'
    },
    {
      id: 't3',
      userId: 'u3',
      title: 'Prepare issue template',
      summary: 'Prepare and describe an  issue template which will help with project management.',
      dueDate: '2024-06-15'
    },
    {
      id: 't4',
      userId: 'u4',
      title: 'Design database schema',
      summary: 'Design a database schema for the online shop application.',
      dueDate: '2024-07-20'
    },
    {
      id: 't5',
      userId: 'u5',
      title: 'Set up CI/CD pipeline',
      summary: 'Set up a continuous integration and deployment pipeline for the project.',
      dueDate: '2024-08-30'
    },
    {
      id: 't6',
      userId: 'u6',
      title: 'Conduct user testing',
      summary: 'Conduct user testing sessions to gather feedback on the prototype.',
      dueDate: '2024-09-15'
    },
    {
  id: 't1',
  userId: 'u1',
  title: 'Project Requirement Gathering',
  summary: 'Collect detailed functional and non-functional requirements, user goals, and system expectations.',
  dueDate: '2025-01-10'
},
{
  id: 't2',
  userId: 'u2',
  title: 'Market & Competitor Analysis',
  summary: 'Research similar apps, identify feature gaps, and analyze user expectations and market opportunities.',
  dueDate: '2025-01-12'
},
{
  id: 't3',
  userId: 'u3',
  title: 'Define App Scope & MVP',
  summary: 'Prioritize features and define the minimum viable product with essential functionality.',
  dueDate: '2025-01-13'
},
{
  id: 't4',
  userId: 'u4',
  title: 'App Architecture Planning',
  summary: 'Create a detailed technical architecture including data flow, navigation, backend structure, and tech stack.',
  dueDate: '2025-01-15'
},
{
  id: 't5',
  userId: 'u5',
  title: 'UI/UX Wireframing',
  summary: 'Design low-fidelity wireframes for all screens, defining layout, flow, and basic interactions.',
  dueDate: '2025-01-18'
},
{
  id: 't6',
  userId: 'u6',
  title: 'High-Fidelity UI Design',
  summary: 'Develop high-quality screen designs with final colors, icons, typography, and animations.',
  dueDate: '2025-01-22'
},
{
  id: 't7',
  userId: 'u1',
  title: 'Branding & Style Guide',
  summary: 'Create a complete design system including logo, color palette, typography, and iconography.',
  dueDate: '2025-01-23'
},
{
  id: 't8',
  userId: 'u2',
  title: 'Backend Architecture Setup',
  summary: 'Set up backend environment, database, server configuration, and initial API structure.',
  dueDate: '2025-01-25'
},
{
  id: 't9',
  userId: 'u3',
  title: 'API Endpoint Planning & Documentation',
  summary: 'Document all API routes, data schemas, authentication methods, and response structures.',
  dueDate: '2025-01-26'
},
{
  id: 't10',
  userId: 'u4',
  title: 'User Authentication Module',
  summary: 'Implement login, signup, password reset, OTP verification, and social login with secure token handling.',
  dueDate: '2025-01-30'
},
{
  id: 't11',
  userId: 'u5',
  title: 'Home Screen Development',
  summary: 'Develop the main landing screen with navigation menus, dashboards, or personalized content sections.',
  dueDate: '2025-02-02'
},
{
  id: 't12',
  userId: 'u6',
  title: 'User Profile Module',
  summary: 'Create user profile view, editing options, preferences, and link profiles to the database.',
  dueDate: '2025-02-05'
},
{
  id: 't13',
  userId: 'u1',
  title: 'Core Feature Development – Phase 1',
  summary: 'Develop the primary features of the mobile app that define its main purpose and value.',
  dueDate: '2025-02-10'
},
{
  id: 't14',
  userId: 'u2',
  title: 'Core Feature Development – Phase 2',
  summary: 'Implement additional secondary features and refine functionalities introduced in Phase 1.',
  dueDate: '2025-02-15'
},
{
  id: 't15',
  userId: 'u3',
  title: 'Database Integration',
  summary: 'Integrate mobile app with backend database, ensuring smooth data retrieval and storage.',
  dueDate: '2025-02-17'
},
{
  id: 't16',
  userId: 'u4',
  title: 'Push Notification Integration',
  summary: 'Set up notification services and enable real-time push alerts for user activity and updates.',
  dueDate: '2025-02-18'
},
{
  id: 't17',
  userId: 'u5',
  title: 'Payment Gateway Integration',
  summary: 'Integrate secure payment systems such as Stripe, PayPal, Apple Pay, or Google Pay.',
  dueDate: '2025-02-22'
},
{
  id: 't18',
  userId: 'u6',
  title: 'In-App Messaging System',
  summary: 'Implement real-time messaging with chat history, notifications, typing indicators, and read receipts.',
  dueDate: '2025-02-24'
},
{
  id: 't19',
  userId: 'u1',
  title: 'Search & Filter System',
  summary: 'Build an optimized search engine with keyword matching, filters, and ranked search results.',
  dueDate: '2025-02-26'
},
{
  id: 't20',
  userId: 'u2',
  title: 'Offline Mode & Data Sync',
  summary: 'Enable app functionality without internet using caching and automatic data synchronization.',
  dueDate: '2025-02-27'
},
{
  id: 't21',
  userId: 'u3',
  title: 'Security Enhancements',
  summary: 'Add encryption, secure API communication, validation layers, and protection against security attacks.',
  dueDate: '2025-02-28'
},
{
  id: 't22',
  userId: 'u4',
  title: 'Analytics Integration',
  summary: 'Integrate analytics tools to track user behavior, screen visits, retention, and performance metrics.',
  dueDate: '2025-03-01'
},
{
  id: 't23',
  userId: 'u5',
  title: 'App Performance Optimization',
  summary: 'Boost performance by optimizing UI rendering, API calls, asset sizes, and memory usage.',
  dueDate: '2025-03-03'
},
{
  id: 't24',
  userId: 'u6',
  title: 'Unit Testing',
  summary: 'Write and execute test cases to validate application modules and ensure stability.',
  dueDate: '2025-03-05'
},
{
  id: 't25',
  userId: 'u1',
  title: 'UI/UX Testing',
  summary: 'Conduct usability testing to identify navigation issues, design flaws, or confusing user flows.',
  dueDate: '2025-03-06'
},
{
  id: 't26',
  userId: 'u2',
  title: 'Bug Fixing Round 1',
  summary: 'Address initial bugs found during early testing including UI, logic, and performance issues.',
  dueDate: '2025-03-08'
},
{
  id: 't27',
  userId: 'u3',
  title: 'Beta Release',
  summary: 'Publish a beta version for testers, gather crash reports, performance logs, and user behavior data.',
  dueDate: '2025-03-10'
},
{
  id: 't28',
  userId: 'u4',
  title: 'Feedback Collection & Improvement',
  summary: 'Analyze tester feedback and implement improvements in design, features, and performance.',
  dueDate: '2025-03-12'
},
{
  id: 't29',
  userId: 'u5',
  title: 'Final QA & Regression Testing',
  summary: 'Conduct final full-app testing to ensure stability, compatibility, and bug-free performance.',
  dueDate: '2025-03-14'
},
{
  id: 't30',
  userId: 'u6',
  title: 'App Store Deployment',
  summary: 'Prepare app store listing, screenshots, descriptions, and publish to Play Store/App Store.',
  dueDate: '2025-03-15'
}

  ];
  constructor() {
    const tasks = localStorage.getItem('tasks');
    if (tasks) {
      this.tasks = JSON.parse(tasks);
    }
  }
  getUserTasks(userId: string) {
    return this.tasks.filter(task => task.userId === userId);
  }
  addTask(taskData: NewTaskData , userId: string) {
    this.tasks.unshift({
        id: new Date().getTime().toString(),
        userId: userId,
        title: taskData.title,
        summary: taskData.summary,
        dueDate: taskData.date
    });
}
RemoveTask(Id: string) {
    this.tasks = this.tasks.filter((task) => task.id !== Id);
    this.saveTask();
  }
  private saveTask() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
}