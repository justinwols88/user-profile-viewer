import React, { useState, useEffect, useCallback } from "react";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import axios from "axios";
import { motion } from "framer-motion";
import {
  Search,
  User,
  Mail,
  Phone,
  Building,
  MapPin,
  FileText,
  RefreshCw,
  AlertCircle,
  Loader2,
  Globe,
  ChevronRight,
  CheckCircle,
  Sparkles,
  Cpu,
  Shield,
  Clock,
  Database,
  Layers,
  Activity,
  BarChart3,
  Users,
  Code,
  Rocket,
  Star,
  Target,
  Infinity as InfinityIcon,
  Zap as Lightning,
  Palette,
  Terminal,
} from "lucide-react";
import "./App.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

// Elite color palette
const COLORS = {
  primary: {
    light: "#8B5CF6", // Vibrant purple
    main: "#7C3AED", // Deep purple
    dark: "#6D28D9", // Dark purple
  },
  secondary: {
    light: "#06B6D4", // Cyan
    main: "#0891B2", // Deep cyan
    dark: "#0E7490", // Dark cyan
  },
  accent: {
    light: "#F59E0B", // Amber
    main: "#D97706", // Deep amber
    dark: "#B45309", // Dark amber
  },
  neutral: {
    50: "#FAFAFA",
    100: "#F4F4F5",
    200: "#E4E4E7",
    300: "#D4D4D8",
    400: "#A1A1AA",
    500: "#71717A",
    600: "#52525B",
    700: "#3F3F46",
    800: "#27272A",
    900: "#18181B",
    950: "#09090B",
  },
  success: "#10B981",
  warning: "#F59E0B",
  error: "#EF4444",
  info: "#3B82F6",
};

const apiClient = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 8000,
});

interface UserData {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
}

interface PostData {
  id: number;
  userId: number;
  title: string;
  body: string;
}

const fetchUser = async (userId: string): Promise<UserData> => {
  const { data } = await apiClient.get(`/users/${userId}`);
  return data;
};

const fetchUserPosts = async (userId: string): Promise<PostData[]> => {
  const { data } = await apiClient.get(`/posts?userId=${userId}`);
  return data;
};

// Glassmorphic card component
type GlassCardProps = {
  className?: string;
  children?: React.ReactNode;
};

const GlassCard = ({ children, className = "" }: GlassCardProps) => {
  const combinedClassName = ["glass-card", className].filter(Boolean).join(" ");
  return <div className={ combinedClassName }> { children } </div>;
};

// Animated gradient text
function GradientText({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={ `gradient-text ${className}` }> { children } </span>;
}

// Particle background
const ParticleBackground: React.FC = () => {
  return (
    <div className="particle-background">
      {Array.from({ length: 50 }).map((_, i) => (
        <motion.div
          key={i}
          className="particle"
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.5, 0],
            scale: [0, 1, 0],
            x: Math.random() * 100 - 50,
            y: Math.random() * 100 - 50,
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
};

const useUserData = (userId: string) => {
  const userQuery = useQuery({
    queryKey: ["user", userId],
    queryFn: () => fetchUser(userId),
    // Ensure numeric validation uses Number to avoid unintended parsing and TS arithmetic warnings
    enabled: !!userId && !Number.isNaN(Number(userId)),
    retry: (failureCount: number, error: any) => {
      if (error?.response?.status === 404) return false;
      return failureCount < 1;
    },
  });

  const postsQuery = useQuery({
    queryKey: ["posts", userId],
    queryFn: () => fetchUserPosts(userId),
    enabled: !!userQuery.data,
  });

  return {
    user: userQuery.data,
    posts: postsQuery.data,
    isLoading: userQuery.isLoading || postsQuery.isLoading,
    isError: userQuery.isError || postsQuery.isError,
    error: userQuery.error || postsQuery.error,
    isFetching: userQuery.isFetching || postsQuery.isFetching,
    refetch: () => {
      userQuery.refetch();
      postsQuery.refetch();
    },
  };
};

const LoadingSkeleton: React.FC = () => {
  return (
    <motion.div
      initial= {{ opacity: 0 }
}
animate = {{ opacity: 1 }}
className = "loading-skeleton"
  >
  <div className="skeleton-main" >
    <div className="skeleton-avatar shimmer" />
      <div className="skeleton-details" >
        <div className="skeleton-line shimmer" />
          <div className="skeleton-line shimmer" />
            <div className="skeleton-line shimmer" />
              </div>
              </div>
              < div className = "skeleton-grid" >
              {
                Array.from({ length: 4 }).map((_, i) => (
                  <div key= { i } className = "skeleton-card shimmer" />
        ))
              }
                </div>
                </motion.div>
  );
};

const ErrorState = ({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) => (
  <motion.div
    initial= {{ scale: 0.9, opacity: 0 }}
animate = {{ scale: 1, opacity: 1 }}
className = "error-state"
  >
  <div className="error-icon-container" >
    <AlertCircle size={ 64 } />
      < div className = "error-glow" />
        </div>
        < h3 > Query Failed </h3>
          < p > { message } </p>
          < motion.button
whileHover = {{ scale: 1.05 }}
whileTap = {{ scale: 0.95 }}
onClick = { onRetry }
className = "retry-btn"
  >
  <RefreshCw size={ 18 } />
      Retry Query
  </motion.button>
  </motion.div>
);

const UserProfile = ({ userId }: { userId: string }) => {
  const { user, posts, isLoading, isError, error, isFetching, refetch } =
    useUserData(userId);

  if (!userId || userId.trim() === "") {
    return (
      <motion.div
        initial= {{ opacity: 0, y: 20 }
  }
  animate = {{ opacity: 1, y: 0 }
}
className = "empty-state"
  >
  <div className="empty-icon" >
    <Sparkles size={ 64 } />
      </div>
      < h3 > Welcome to Quantum Explorer </h3>
        < p > Enter a user ID(1 - 10) to unveil data insights </p>
          < div className = "empty-orbits" >
          {
            Array.from({ length: 3 }).map((_, i) => (
              <div key= { i } className = "orbit" >
              { " "}
              </div>
            ))
          }
            </div>
            </motion.div>
    );
  }

if (isLoading) {
  return <LoadingSkeleton />;
}

if (isError) {
  return (
    <ErrorState
        message= { error instanceof Error ? error.message : "Data fetch failed" }
  onRetry = { refetch }
    />
    );
}

return (
  <motion.div
      initial= {{ opacity: 0 }}
animate = {{ opacity: 1 }}
className = "profile-container"
  >
  { isFetching && (
    <motion.div
          initial={ { opacity: 0 } }
animate = {{ opacity: 1 }}
className = "fetching-overlay"
  >
  <Loader2 size={ 32 } className = "spinner" />
    <span>Synchronizing Data...</span>
      </motion.div>
      )}

{
  user && (
    <GlassCard className="user-profile-main" >
      <div className="profile-header" >
        <div className="avatar-container" >
          <div className="avatar-glow" > </div>
            < div className = "avatar" > { user.name.charAt(0).toUpperCase() } </div>
              </div>
              < div className = "user-info" >
                <div className="user-title" >
                  <h2>{ user.name } </h2>
                  < div className = "user-badges" >
                    <span className="badge verified" >
                      <CheckCircle size={ 12 } />
  Verified
    </span>
    < span className = "badge active" >
      <Activity size={ 12 } />
  Active
    </span>
    </div>
    </div>
    < p className = "username" > @{ user.username } </p>
      < div className = "user-stats" >
        <div className="stat" >
          <Database size={ 14 } />
            < span > ID: { user.id } </span>
              </div>
              < div className = "stat" >
                <FileText size={ 14 } />
                  < span > { posts?.length || 0
} Posts </span>
  </div>
  < div className = "stat" >
    <BarChart3 size={ 14 } />
      < span > Premium </span>
      </div>
      </div>
      </div>
      </div>

      < div className = "contact-grid" >
        <div className="contact-item" >
          <div className="contact-icon" >
            <Mail size={ 20 } />
              </div>
              < div >
              <label>Email </label>
              < a href = {`mailto:${user.email}`} className = "contact-value" >
                { user.email }
                </a>
                </div>
                </div>
                < div className = "contact-item" >
                  <div className="contact-icon" >
                    <Phone size={ 20 } />
                      </div>
                      < div >
                      <label>Phone </label>
                      < a href = {`tel:${user.phone}`} className = "contact-value" >
                        { user.phone }
                        </a>
                        </div>
                        </div>
                        < div className = "contact-item" >
                          <div className="contact-icon" >
                            <Globe size={ 20 } />
                              </div>
                              < div >
                              <label>Website </label>
                              < a
href = {`http://${user.website}`}
target = "_blank"
rel = "noopener noreferrer"
className = "contact-value"
  >
  { user.website }
  </a>
  </div>
  </div>
  </div>

  < div className = "info-grid" >
    <GlassCard className="info-card" >
      <div className="info-header" >
        <Building size={ 20 } />
          < h4 > Company </h4>
          </div>
          < h3 > { user.company.name } </h3>
          < p className = "catchphrase" > "{user.company.catchPhrase}" </p>
            < div className = "info-tag" > { user.company.bs } </div>
              </GlassCard>

              < GlassCard className = "info-card" >
                <div className="info-header" >
                  <MapPin size={ 20 } />
                    < h4 > Location </h4>
                    </div>
                    < h3 > { user.address.city } </h3>
                    <p>
{ " " }
{ user.address.street }, { user.address.suite } { " " }
</p>
  < div className = "info-tag" > { user.address.zipcode } </div>
    </GlassCard>
    </div>
    </GlassCard>
      )}

{
  posts && posts.length > 0 && (
    <motion.div
          initial={ { opacity: 0, y: 20 } }
  animate = {{ opacity: 1, y: 0 }
}
className = "posts-section"
  >
  <div className="section-header" >
    <div className="section-title" >
      <FileText size={ 24 } />
        < h3 > Quantum Posts </h3>
          < span className = "count-badge" > { posts.length } </span>
            </div>
            < p className = "section-subtitle" >
              { " "}
              Data stream analysis from user activity{ " " }
</p>
  </div>

  < div className = "posts-grid" >
  {
    posts.slice(0, 8).map((post: PostData, index: number) => (
      <motion.div
                key= { post.id }
                initial = {{ opacity: 0, y: 20 }}
animate = {{ opacity: 1, y: 0 }}
transition = {{ delay: index * 0.1 }}
whileHover = {{ y: -8 }}
className = "post-card"
  >
  <div className="post-header" >
    <span className="post-id" >#{ post.id } </span>
      < div className = "post-meta" >
        <span className="post-time" > 3 min </span>
          < div className = "post-status" > </div>
            </div>
            </div>
            < h4 > { post.title } </h4>
            < p className = "post-body" > { post.body.substring(0, 100) }...</p>
              < div className = "post-footer" >
                <motion.button whileHover={ { x: 5 } } className = "read-more" >
                  Analyze
                  < ChevronRight size = { 16} />
                    </motion.button>
                    < div className = "post-tags" >
                      <span className="tag" > Data </span>
                        < span className = "tag" > User </span>
                          </div>
                          </div>
                          </motion.div>
            ))}
</div>

{
  posts.length > 8 && (
    <div className="view-all" >
      <motion.button
                whileHover={ { scale: 1.05 } }
  whileTap = {{ scale: 0.95 }
}
className = "view-all-btn"
  >
  Load Quantum Stream({ posts.length } total)
    < ChevronRight size = { 18} />
      </motion.button>
      </div>
          )}
</motion.div>
      )}
</motion.div>
  );
};

const AppContent = () => {
  const [userId, setUserId] = useState("1");
  const [inputValue, setInputValue] = useState("1");
  const [searchHistory, setSearchHistory] = useState<string[]>(["1", "2", "3"]);
  const [activeFeature, setActiveFeature] = useState<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputValue !== userId) {
        setUserId(inputValue);
        if (
          inputValue &&
          !searchHistory.includes(inputValue) &&
          searchHistory.length < 6
        ) {
          setSearchHistory((prev) => [inputValue, ...prev.slice(0, 5)]);
        }
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [inputValue, userId]);

  const handleQuickSelect = useCallback((id: string) => {
    setInputValue(id);
    setUserId(id);
  }, []);

  const features = [
    {
      icon: <Cpu size={ 24} />,
    title: "Quantum Caching",
    description:
    "Intelligent data persistence with multi-layer cache strategy",
    color: COLORS.primary.main,
    },
  {
    icon: <Lightning size={ 24 } />,
title: "Real-time Sync",
  description: "Live data synchronization with background updates",
    color: COLORS.secondary.main,
    },
{
  icon: <Shield size={ 24 } />,
  title: "Error Resilience",
    description: "Graceful degradation and automatic recovery systems",
      color: COLORS.success,
    },
{
  icon: <InfinityIcon size={ 24 } />,
  title: "Infinite Scroll",
    description: "Optimized pagination with virtualized rendering",
      color: COLORS.accent.main,
    },
{
  icon: <Activity size={ 24 } />,
  title: "Performance Metrics",
    description: "Real-time analytics and performance monitoring",
      color: COLORS.info,
    },
{
  icon: <Layers size={ 24 } />,
  title: "Layered Architecture",
    description: "Microservices-ready with clean separation of concerns",
      color: COLORS.warning,
    },
  ];

return (
  <div className= "app" >
  <ParticleBackground />

{/* Cosmic Header */ }
<motion.header
        initial={ { y: -100 } }
animate = {{ y: 0 }}
className = "cosmic-header"
  >
  <div className="header-content" >
    <motion.div whileHover={ { scale: 1.05 } } className = "logo-container" >
      <div className="logo-icon" >
        <Terminal size={ 32 } />
          < div className = "logo-glow" > </div>
            </div>
            < div >
            <h1 className="logo-title" >
              <GradientText>Quantum </GradientText> Explorer
              </h1>
              < p className = "logo-subtitle" >
                { " "}
Next - Gen Data Visualization Platform{ " " }
</p>
  </div>
  </motion.div>

  < div className = "header-stats" >
    <div className="stat" >
      <Database size={ 16 } />
        < span > Cache: 100 % </span>
          </div>
          < div className = "stat" >
            <Activity size={ 16 } />
              < span > API: Live </span>
                </div>
                < div className = "stat" >
                  <Rocket size={ 16 } />
                    < span > v2.0.0 </span>
                      </div>
                      </div>
                      </div>
                      </motion.header>

                      < main className = "app-main" >
                        <div className="cosmic-container" >
                          {/* Quantum Control Panel */ }
                          < motion.div
initial = {{ opacity: 0, y: 30 }}
animate = {{ opacity: 1, y: 0 }}
className = "control-panel"
  >
  <GlassCard className="search-section" >
    <div className="search-header" >
      <div className="search-title" >
        <Search size={ 22 } />
          < h2 > Quantum Query </h2>
            </div>
            < div className = "api-indicator" >
              <div className="indicator-dot" > </div>
                < span > JSONPlaceholder v1.0 </span>
                  </div>
                  </div>

                  < div className = "search-input-container" >
                    <div className="input-field" >
                      <input
                    type="text"
value = { inputValue }
onChange = {(e) => setInputValue(e.target.value)}
placeholder = "Enter quantum identifier (1-10)..."
className = "quantum-input"
  />
  <div className="input-helper" >
    <span>Experimental IDs: 1 - 10 | Stress Test: 999 </span>
      </div>
      </div>

      < motion.button
whileHover = {{ scale: 1.05 }}
whileTap = {{ scale: 0.95 }}
onClick = {() => setUserId(inputValue)}
className = "quantum-btn"
  >
  <Sparkles size={ 18 } />
                  Execute Query
  </motion.button>
  </div>

{/* Quick Access Grid */ }
<div className="quick-access" >
  <h3>Quantum Nodes </h3>
    < div className = "node-grid" >
    {
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((id) => (
        <motion.button
                      key= { id }
                      whileHover = {{ scale: 1.1, rotate: 5 }}
whileTap = {{ scale: 0.9 }}
onClick = {() => handleQuickSelect(id.toString())}
className = {`node ${inputValue === id.toString() ? "node-active" : ""
  }`}
                    >
  <div className="node-icon" >
    <User size={ 14 } />
      </div>
      < span className = "node-label" > Node { id } </span>
        </motion.button>
                  ))}
</div>
  </div>

{/* Search History */ }
{
  searchHistory.length > 0 && (
    <div className="history-section" >
      <div className="history-header" >
        <h3>Temporal Log </h3>
          < button
  onClick = {() => setSearchHistory([])
}
className = "clear-history"
  >
  Purge Log
    </button>
    </div>
    < div className = "history-items" >
    {
      searchHistory.map((item) => (
        <motion.button
                        key= { item }
                        whileHover = {{ x: 5 }}
onClick = {() => handleQuickSelect(item)}
className = "history-item"
  >
  <Clock size={ 12 } />
    < span > ID: { item } </span>
      </motion.button>
                    ))}
</div>
  </div>
              )}
</GlassCard>

{/* Stats Dashboard */ }
<GlassCard className="stats-dashboard" >
  <div className="dashboard-header" >
    <Activity size={ 22 } />
      < h2 > Quantum Dashboard </h2>
        </div>

        < div className = "stats-grid" >
          <div className="stat-card" >
            <div
                    className="stat-icon"
style = {{ background: `${COLORS.primary.main}20` }}
                  >
  <Users size={ 20 } style = {{ color: COLORS.primary.main }} />
    </div>
    < div className = "stat-info" >
      <span className="stat-value" > 10 </span>
        < span className = "stat-label" > Active Nodes </span>
          </div>
          </div>

          < div className = "stat-card" >
            <div
                    className="stat-icon"
style = {{ background: `${COLORS.secondary.main}20` }}
                  >
  <Database
                      size={ 20 }
style = {{ color: COLORS.secondary.main }}
                    />
  </div>
  < div className = "stat-info" >
    <span className="stat-value" >∞</span>
      < span className = "stat-label" > Cache Hits </span>
        </div>
        </div>

        < div className = "stat-card" >
          <div
                    className="stat-icon"
style = {{ background: `${COLORS.success}20` }}
                  >
  <Lightning size={ 20 } style = {{ color: COLORS.success }} />
    </div>
    < div className = "stat-info" >
      <span className="stat-value" >< 50ms </span>
        < span className = "stat-label" > Query Speed </span>
          </div>
          </div>

          < div className = "stat-card" >
            <div
                    className="stat-icon"
style = {{ background: `${COLORS.warning}20` }}
                  >
  <BarChart3 size={ 20 } style = {{ color: COLORS.warning }} />
    </div>
    < div className = "stat-info" >
      <span className="stat-value" > 100 % </span>
        < span className = "stat-label" > Uptime </span>
          </div>
          </div>
          </div>

          < div className = "dashboard-footer" >
            <div className="cache-status" >
              <div className="status-indicator" > </div>
                < span > Cache Active: 5 minutes </span>
                  </div>
                  < button
onClick = {() => queryClient.invalidateQueries()}
className = "refresh-cache"
  >
  <RefreshCw size={ 16 } />
                  Refresh Cache
  </button>
  </div>
  </GlassCard>
  </motion.div>

{/* Main Profile Section */ }
<motion.div
            initial={ { opacity: 0 } }
animate = {{ opacity: 1 }}
transition = {{ delay: 0.2 }}
className = "profile-section"
  >
  <div className="section-header" >
    <div className="section-title" >
      <User size={ 28 } />
        <h2>
                  Quantum Profile < span className = "profile-id" >#{ userId } </span>
  </h2>
  </div>
  < div className = "section-controls" >
    <motion.button
                  whileHover={ { scale: 1.05 } }
whileTap = {{ scale: 0.95 }}
className = "control-btn"
  >
  <Code size={ 16 } />
                  Export Data
  </motion.button>
  < motion.button
whileHover = {{ scale: 1.05 }}
whileTap = {{ scale: 0.95 }}
className = "control-btn secondary"
  >
  <Palette size={ 16 } />
                  Customize View
  </motion.button>
  </div>
  </div>

  < UserProfile userId = { userId } />
    </motion.div>

{/* Features Showcase */ }
<motion.div
            initial={ { opacity: 0, y: 30 } }
animate = {{ opacity: 1, y: 0 }}
transition = {{ delay: 0.4 }}
className = "features-showcase"
  >
  <div className="showcase-header" >
    <h2>
    <Star size={ 28 } />
      < GradientText > Quantum Features </GradientText>
        </h2>
        < p className = "showcase-subtitle" >
          { " "}
                Powered by React Query v5 & Advanced React Patterns{ " " }
</p>
  </div>

  < div className = "features-grid" >
  {
    features.map((feature, index) => (
      <motion.div
                  key= { feature.title }
                  initial = {{ opacity: 0, scale: 0.9 }}
animate = {{ opacity: 1, scale: 1 }}
transition = {{ delay: 0.1 * index }}
whileHover = {{
  scale: 1.05,
    rotateX: 5,
      rotateY: 5,
                  }}
onHoverStart = {() => setActiveFeature(index)}
onHoverEnd = {() => setActiveFeature(null)}
className = "feature-card"
  >
  <div
                    className="feature-icon-container"
style = {{
  background: `linear-gradient(135deg, ${feature.color}20, ${feature.color}10)`,
    borderColor: `${feature.color}40`,
                    }}
                  >
  { feature.icon }
  </div>
  < h3 > { feature.title } </h3>
  < p > { feature.description } </p>
  < div className = "feature-tags" >
    <span className="tag" > React </span>
      < span className = "tag" > TypeScript </span>
        < span className = "tag" > Advanced </span>
          </div>
{
  activeFeature === index && (
    <motion.div
                      initial={ { opacity: 0, scale: 0 } }
  animate = {{ opacity: 1, scale: 1 }
}
className = "feature-hover-glow"
style = {{ background: `${feature.color}20` }}
                    />
                  )}
</motion.div>
              ))}
</div>
  </motion.div>
  </div>
  </main>

{/* Elite Footer */ }
<motion.footer
        initial={ { opacity: 0 } }
animate = {{ opacity: 1 }}
transition = {{ delay: 0.6 }}
className = "elite-footer"
  >
  <div className="footer-content" >
    <div className="footer-main" >
      <div className="footer-brand" >
        <Terminal size={ 20 } />
          < span > Quantum Explorer v2.0 </span>
            </div>
            < p className = "footer-text" >
              Built with <GradientText>React Query </GradientText> • Powered by{" "}
                < GradientText > JSONPlaceholder API </GradientText> • Designed with{" "}
                  < GradientText > Framer Motion </GradientText>
                    </p>
                    </div>

                    < div className = "footer-links" >
                      <a
              href="https://tanstack.com/query"
target = "_blank"
rel = "noopener noreferrer"
className = "footer-link"
  >
  <Cpu size={ 14 } />
              React Query
  </a>
  < a
href = "https://jsonplaceholder.typicode.com"
target = "_blank"
rel = "noopener noreferrer"
className = "footer-link"
  >
  <Database size={ 14 } />
              API Docs
  </a>
  < a
href = "https://github.com"
target = "_blank"
rel = "noopener noreferrer"
className = "footer-link"
  >
  <Code size={ 14 } />
Source
  </a>
  < button className = "footer-link devtools-btn" >
    <Target size={ 14 } />
              DevTools Active
  </button>
  </div>
  </div>

  < div className = "footer-bottom" >
    <p>
            © 2025 loss of sleep and time API. If you found this you are wasting
            your time. Also, this project was hand crafted with time and effort.{ " " }
</p>
  < div className = "footer-status" >
    <div className="status-dot active" > </div>
      < span > System Status: Optimal </span>
        </div>
        </div>
        </motion.footer>
        </div>
  );
};

const App = () => {
  return (
    <QueryClientProvider client= { queryClient } >
    <AppContent />
    < ReactQueryDevtools initialIsOpen = { false} />
      </QueryClientProvider>
  );
};

export default App;
