"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

import { 
  Github, Linkedin, Mail, Phone, Globe, ExternalLink, Server, Shield, Database, Code2,
  Users, Settings, LogOut, Eye, Edit, Trash2, Plus, BarChart3, FileText, Lock
} from 'lucide-react';

// ----------------------------
// Helper UI atoms (Tailwind)
// ----------------------------
const Container = ({ children }) => (
  <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
);

const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-zinc-900 ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, color = "gray" }) => {
  const colorMap = {
    gray: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200",
    blue: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    green: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    red: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    yellow: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  };
  
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${colorMap[color]}`}>
      {children}
    </span>
  );
};

const Button = ({ children, variant = "primary", onClick, className = "", icon: Icon }) => {
  const variantMap = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600",
    danger: "bg-red-600 text-white hover:bg-red-700",
    success: "bg-green-600 text-white hover:bg-green-700",
  };
  
  return (
    <button 
      className={`flex items-center gap-2 rounded-lg px-4 py-2 font-medium transition ${variantMap[variant]} ${className}`}
      onClick={onClick}
    >
      {Icon && <Icon size={16} />}
      {children}
    </button>
  );
};

const Input = ({ label, type = "text", value, onChange, placeholder, className = "" }) => (
  <div className={`w-full ${className}`}>
    {label && <label className="mb-2 block text-sm font-medium">{label}</label>}
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm outline-none transition focus:ring-2 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-900"
    />
  </div>
);

const TextArea = ({ label, value, onChange, placeholder, rows = 4, className = "" }) => (
  <div className={`w-full ${className}`}>
    {label && <label className="mb-2 block text-sm font-medium">{label}</label>}
    <textarea
      rows={rows}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm outline-none transition focus:ring-2 focus:ring-blue-500 dark:border-zinc-700 dark:bg-zinc-900"
    />
  </div>
);

// ----------------------------
// Authentication
// ----------------------------
const LoginPage = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({ username: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would verify these against your backend
    if (credentials.username === "Admin" && credentials.password === "Admin") {
      onLogin(true);
      localStorage.setItem("adminAuth", "true");
    } else {
      alert("Invalid credentials. Try admin/password");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 dark:bg-zinc-950">
      <Card className="w-full max-w-md p-8">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold">Admin Panel</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Sign in to manage your portfolio</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Username"
            value={credentials.username}
            onChange={(e) => setCredentials({...credentials, username: e.target.value})}
            placeholder="Enter your username"
          />
          
          <Input
            label="Password"
            type="password"
            value={credentials.password}
            onChange={(e) => setCredentials({...credentials, password: e.target.value})}
            placeholder="Enter your password"
          />
          
          <Button type="submit" className="w-full" icon={Lock}>
           Login
          </Button>
        </form>
        
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>Demo credentials: admin / password</p>
        </div>
      </Card>
    </div>
  );
};

// ----------------------------
// Navigation
// ----------------------------
const AdminNav = ({ currentSection, setCurrentSection, onLogout }) => {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "projects", label: "Projects", icon: FileText },
    { id: "skills", label: "Skills", icon: Code2 },
    { id: "profile", label: "Profile", icon: Users },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="font-semibold">Admin Panel</h1>
            
            <nav className="hidden gap-1 md:flex">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentSection(item.id)}
                    className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${
                      currentSection === item.id 
                        ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200" 
                        : "text-gray-700 hover:bg-gray-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    }`}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
          
          <Button variant="secondary" onClick={onLogout} icon={LogOut}>
            Logout
          </Button>
        </div>
      </Container>
    </div>
  );
};

// ----------------------------
// Dashboard
// ----------------------------
const Dashboard = () => {
  const stats = [
    { label: "Total Projects", value: "3", change: "+1 this month", icon: FileText, color: "blue" },
    { label: "Skills Listed", value: "15", change: "+3 this month", icon: Code2, color: "green" },
    { label: "Page Views", value: "1.2K", change: "+200 this week", icon: Eye, color: "yellow" },
    { label: "Contact Messages", value: "24", change: "+5 this week", icon: Mail, color: "red" },
  ];

  return (
    <div className="py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Overview of your portfolio content and performance</p>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                    <h3 className="mt-1 text-2xl font-bold">{stat.value}</h3>
                    <p className="mt-1 text-xs text-gray-500">{stat.change}</p>
                  </div>
                  <div className={`rounded-lg p-3 bg-${stat.color}-100 text-${stat.color}-600 dark:bg-${stat.color}-900 dark:text-${stat.color}-300`}>
                    <Icon size={20} />
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
      
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h3 className="text-lg font-semibold">Recent Activity</h3>
          <div className="mt-4 space-y-4">
            <div className="flex items-start gap-3">
              <div className="rounded-full bg-blue-100 p-2 dark:bg-blue-900">
                <Edit size={16} className="text-blue-600 dark:text-blue-300" />
              </div>
              <div>
                <p className="text-sm">You updated the WatchEarner project</p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-full bg-green-100 p-2 dark:bg-green-900">
                <Plus size={16} className="text-green-600 dark:text-green-300" />
              </div>
              <div>
                <p className="text-sm">You added a new skill: Next.js</p>
                <p className="text-xs text-gray-500">1 day ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-full bg-yellow-100 p-2 dark:bg-yellow-900">
                <Settings size={16} className="text-yellow-600 dark:text-yellow-300" />
              </div>
              <div>
                <p className="text-sm">You updated your profile information</p>
                <p className="text-xs text-gray-500">3 days ago</p>
              </div>
            </div>
          </div>
        </Card>
        
        <Card className="p-6">
          <h3 className="text-lg font-semibold">Quick Actions</h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Button variant="secondary" className="justify-center" icon={Plus}>
              New Project
            </Button>
            <Button variant="secondary" className="justify-center" icon={Edit}>
              Edit Profile
            </Button>
            <Button variant="secondary" className="justify-center" icon={Eye}>
              View Site
            </Button>
            <Button variant="secondary" className="justify-center" icon={Settings}>
              Settings
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

// ----------------------------
// Projects Management
// ----------------------------
const ProjectsManager = () => {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "WatchEarner (MVP)",
      description: "Platform where users watch short videos to earn rewards. Includes user dashboard, referrals, and payments.",
      technologies: ["Next.js", "Node", "MongoDB"],
      links: { demo: "#", github: "#" }
    },
    {
      id: 2,
      title: "School Mgmt & Permission",
      description: "App for managing student permissions, visits, and records with role-based access.",
      technologies: ["Laravel", "PostgreSQL"],
      links: { github: "#" }
    },
    {
      id: 3,
      title: "Network Security Lab",
      description: "Home lab using pfSense, Security Onion, and Splunk. Includes pentesting notes (Nmap, Gobuster) and detections.",
      technologies: ["pfSense", "Splunk"],
      links: { writeup: "#", github: "#" }
    }
  ]);
  
  const [editingProject, setEditingProject] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    technologies: "",
    demoLink: "",
    githubLink: "",
    writeupLink: ""
  });

  const handleEdit = (project) => {
    setEditingProject(project.id);
    setFormData({
      title: project.title,
      description: project.description,
      technologies: project.technologies.join(", "),
      demoLink: project.links.demo || "",
      githubLink: project.links.github || "",
      writeupLink: project.links.writeup || ""
    });
  };

  const handleSave = () => {
    const updatedProjects = projects.map(project => {
      if (project.id === editingProject) {
        return {
          ...project,
          title: formData.title,
          description: formData.description,
          technologies: formData.technologies.split(",").map(tech => tech.trim()),
          links: {
            demo: formData.demoLink,
            github: formData.githubLink,
            writeup: formData.writeupLink
          }
        };
      }
      return project;
    });
    
    setProjects(updatedProjects);
    setEditingProject(null);
    setIsAdding(false);
    setFormData({
      title: "",
      description: "",
      technologies: "",
      demoLink: "",
      githubLink: "",
      writeupLink: ""
    });
  };

  const handleAdd = () => {
    const newProject = {
      id: projects.length + 1,
      title: formData.title,
      description: formData.description,
      technologies: formData.technologies.split(",").map(tech => tech.trim()),
      links: {
        demo: formData.demoLink,
        github: formData.githubLink,
        writeup: formData.writeupLink
      }
    };
    
    setProjects([...projects, newProject]);
    setIsAdding(false);
    setFormData({
      title: "",
      description: "",
      technologies: "",
      demoLink: "",
      githubLink: "",
      writeupLink: ""
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      setProjects(projects.filter(project => project.id !== id));
    }
  };

  return (
    <div className="py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Projects Management</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Manage your portfolio projects</p>
        </div>
        
        <Button 
          onClick={() => {
            setIsAdding(true);
            setEditingProject(null);
            setFormData({
              title: "",
              description: "",
              technologies: "",
              demoLink: "",
              githubLink: "",
              writeupLink: ""
            });
          }} 
          icon={Plus}
        >
          Add Project
        </Button>
      </div>
      
      {(editingProject || isAdding) && (
        <Card className="mb-6 p-6">
          <h3 className="text-lg font-semibold mb-4">
            {isAdding ? "Add New Project" : "Edit Project"}
          </h3>
          
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Project Title"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              placeholder="Enter project title"
            />
            
            <Input
              label="Technologies (comma separated)"
              value={formData.technologies}
              onChange={(e) => setFormData({...formData, technologies: e.target.value})}
              placeholder="Next.js, Node, MongoDB"
            />
            
            <div className="md:col-span-2">
              <TextArea
                label="Description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Enter project description"
                rows={3}
              />
            </div>
            
            <Input
              label="Demo Link"
              value={formData.demoLink}
              onChange={(e) => setFormData({...formData, demoLink: e.target.value})}
              placeholder="https://..."
            />
            
            <Input
              label="GitHub Link"
              value={formData.githubLink}
              onChange={(e) => setFormData({...formData, githubLink: e.target.value})}
              placeholder="https://..."
            />
            
            <Input
              label="Writeup Link"
              value={formData.writeupLink}
              onChange={(e) => setFormData({...formData, writeupLink: e.target.value})}
              placeholder="https://..."
            />
          </div>
          
          <div className="mt-6 flex gap-3">
            <Button onClick={isAdding ? handleAdd : handleSave}>
              {isAdding ? "Add Project" : "Save Changes"}
            </Button>
            <Button variant="secondary" onClick={() => {
              setEditingProject(null);
              setIsAdding(false);
            }}>
              Cancel
            </Button>
          </div>
        </Card>
      )}
      
      <div className="grid gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold">{project.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{project.description}</p>
                  
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <Badge key={i}>{tech}</Badge>
                    ))}
                  </div>
                  
                  <div className="mt-4 flex flex-wrap gap-3">
                    {project.links.demo && (
                      <a href={project.links.demo} className="inline-flex items-center gap-1 text-sm font-medium text-blue-600">
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    )}
                    {project.links.github && (
                      <a href={project.links.github} className="inline-flex items-center gap-1 text-sm font-medium text-gray-600 dark:text-gray-400">
                        <Github size={14} /> GitHub
                      </a>
                    )}
                    {project.links.writeup && (
                      <a href={project.links.writeup} className="inline-flex items-center gap-1 text-sm font-medium text-green-600">
                        <Globe size={14} /> Write-up
                      </a>
                    )}
                  </div>
                </div>
                
                <div className="ml-4 flex gap-2">
                  <Button variant="secondary" onClick={() => handleEdit(project)} icon={Edit} className="!p-2">
                    <Edit size={16} />
                  </Button>
                  <Button variant="danger" onClick={() => handleDelete(project.id)} icon={Trash2} className="!p-2">
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// ----------------------------
// Skills Management
// ----------------------------
const SkillsManager = () => {
  const [skills, setSkills] = useState({
    languages: ["JavaScript (ES6+)", "PHP", "Python (basics)", "SQL"],
    frameworks: ["Next.js", "Node.js + Express", "Tailwind CSS", "Laravel"],
    databases: ["MongoDB", "PostgreSQL", "MySQL"],
    tools: ["Git/GitHub", "pfSense", "Cisco PT", "TryHackMe", "Splunk", "Wireshark"]
  });
  
  const [editingCategory, setEditingCategory] = useState(null);
  const [editValue, setEditValue] = useState("");

  const handleEdit = (category) => {
    setEditingCategory(category);
    setEditValue(skills[category].join(", "));
  };

  const handleSave = (category) => {
    setSkills({
      ...skills,
      [category]: editValue.split(",").map(skill => skill.trim()).filter(skill => skill !== "")
    });
    setEditingCategory(null);
  };

  const handleDelete = (category, index) => {
    const updatedSkills = [...skills[category]];
    updatedSkills.splice(index, 1);
    setSkills({
      ...skills,
      [category]: updatedSkills
    });
  };

  return (
    <div className="py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">Skills Management</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Manage your skills and technologies</p>
      </div>
      
      <Card className="p-6">
        <div className="grid gap-6 md:grid-cols-2">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold capitalize">{category}</h3>
                
                {editingCategory === category ? (
                  <div className="flex gap-2">
                    <Button onClick={() => handleSave(category)} className="!py-1 !px-3" icon={Edit}>
                      Save
                    </Button>
                    <Button variant="secondary" onClick={() => setEditingCategory(null)} className="!py-1 !px-3">
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <Button onClick={() => handleEdit(category)} className="!py-1 !px-3" icon={Edit}>
                    Edit
                  </Button>
                )}
              </div>
              
              {editingCategory === category ? (
                <TextArea
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  placeholder="Enter skills separated by commas"
                  rows={4}
                />
              ) : (
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, index) => (
                    <div key={index} className="relative group">
                      <Badge>{skill}</Badge>
                      <button 
                        onClick={() => handleDelete(category, index)}
                        className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition bg-red-500 text-white rounded-full p-1"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

// ----------------------------
// Profile Management
// ----------------------------
const ProfileManager = () => {
  const [profile, setProfile] = useState({
    name: "Zabha",
    bio: "I’m a passionate learner in Software Development and IT/Cybersecurity. I love building practical systems and exploring network security labs. Currently, I’m working on WatchEarner and school management systems.",
    email: "mbarushimanae77@gmail.com",
    phone: ["+250 739 051 419", "+250 795 227 114"],
    github: "https://github.com/zabha5",
    linkedin: "https://linkedin.com/in/YourProfile"
  });
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...profile, phone: profile.phone.join(", ") });

  const handleSave = () => {
    setProfile({
      ...formData,
      phone: formData.phone.split(",").map(num => num.trim())
    });
    setIsEditing(false);
  };

  return (
    <div className="py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Profile Management</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Manage your personal information</p>
        </div>
        
        {isEditing ? (
          <div className="flex gap-3">
            <Button onClick={handleSave}>Save Changes</Button>
            <Button variant="secondary" onClick={() => setIsEditing(false)}>Cancel</Button>
          </div>
        ) : (
          <Button onClick={() => {
            setIsEditing(true);
            setFormData({ ...profile, phone: profile.phone.join(", ") });
          }} icon={Edit}>
            Edit Profile
          </Button>
        )}
      </div>
      
      <Card className="p-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Input
            label="Name"
            value={isEditing ? formData.name : profile.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            disabled={!isEditing}
          />
          
          <Input
            label="Email"
            type="email"
            value={isEditing ? formData.email : profile.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            disabled={!isEditing}
          />
          
          <div className="md:col-span-2">
            <Input
              label="Phone Numbers (comma separated)"
              value={isEditing ? formData.phone : profile.phone.join(", ")}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              disabled={!isEditing}
            />
          </div>
          
          <Input
            label="GitHub URL"
            value={isEditing ? formData.github : profile.github}
            onChange={(e) => setFormData({...formData, github: e.target.value})}
            disabled={!isEditing}
          />
          
          <Input
            label="LinkedIn URL"
            value={isEditing ? formData.linkedin : profile.linkedin}
            onChange={(e) => setFormData({...formData, linkedin: e.target.value})}
            disabled={!isEditing}
          />
          
          <div className="md:col-span-2">
            <TextArea
              label="Bio"
              value={isEditing ? formData.bio : profile.bio}
              onChange={(e) => setFormData({...formData, bio: e.target.value})}
              disabled={!isEditing}
              rows={4}
            />
          </div>
        </div>
      </Card>
    </div>
  );
};


// ----------------------------
// Settings
// ----------------------------
const SettingsManager = () => {

  const [settings, setSettings] = useState({
    darkMode: true,
    notifications: true,
    autoSave: false
  });

  const handleToggle = (setting) => {
    setSettings({
      ...settings,
      [setting]: !settings[setting]
    });
  };

  return (
    <div className="py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">Settings</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">Configure your admin panel preferences</p>
      </div>
      
      <Card className="p-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Dark Mode</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Toggle dark/light theme</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={settings.darkMode}
                onChange={() => handleToggle("darkMode")}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Notifications</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Enable desktop notifications</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={settings.notifications}
                onChange={() => handleToggle("notifications")}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Auto Save</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Automatically save changes</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={settings.autoSave}
                onChange={() => handleToggle("autoSave")}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </Card>
      
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Export Data</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Export your portfolio data as a JSON file for backup or migration.</p>
          <Button variant="secondary" className="w-full">Export Data</Button>
        </Card>
        
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Import Data</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Import portfolio data from a JSON file to restore or migrate.</p>
          <Button variant="secondary" className="w-full">Import Data</Button>
        </Card>
      </div>
    </div>
  );
};

// ----------------------------
// Main Admin Component
// ----------------------------
export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentSection, setCurrentSection] = useState("dashboard");

  useEffect(() => {
    // Check if user is already authenticated
    const auth = localStorage.getItem("adminAuth");
    if (auth === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("adminAuth");
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={setIsAuthenticated} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-zinc-950 dark:text-zinc-50">
      <AdminNav 
        currentSection={currentSection} 
        setCurrentSection={setCurrentSection} 
        onLogout={handleLogout}
      />
      
      <Container>
        {currentSection === "dashboard" && <Dashboard />}
        {currentSection === "projects" && <ProjectsManager />}
        {currentSection === "skills" && <SkillsManager />}
        {currentSection === "profile" && <ProfileManager />}
        {currentSection === "settings" && <Settings />}
      </Container>
    </div>
  );
}