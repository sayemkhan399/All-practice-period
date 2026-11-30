// App.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Home, Info, MessageSquare, LayoutDashboard, Settings, LogOut, User, Lock, Mail } from 'lucide-react';

// NavItem Component for sidebar navigation links (used for desktop sidebar)
type NavItemProps = {
  icon: React.ReactNode;
  text: string;
  sectionId: string;
  activeSection: string;
  onClick: (sectionId: string) => void;
};

const NavItem: React.FC<NavItemProps> = ({ icon, text, sectionId, activeSection, onClick }) => {
  const isActive = activeSection === sectionId;
  return (
    <button
      onClick={() => onClick(sectionId)}
      className={`nav-btn w-full text-left flex items-center px-4 py-3 rounded-lg font-medium transition-all duration-200 ease-in-out
        ${isActive ? 'bg-purple-700 text-white shadow-md' : 'text-purple-300 hover:bg-gray-700 hover:text-purple-200'}`}
    >
      {icon}
      <span className="ml-3">{text}</span>
    </button>
  );
};

// MobileBottomNav Component (for small devices)
type MobileBottomNavProps = {
  activeSection: string;
  showContent: (sectionId: string) => void;
};

const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ activeSection, showContent }) => {
  const navItems = [
    { icon: <Home size={20} />, text: 'Home', sectionId: 'home' },
    { icon: <Info size={20} />, text: 'About', sectionId: 'about' },
    { icon: <MessageSquare size={20} />, text: 'Chat', sectionId: 'chat' },
    { icon: <LayoutDashboard size={20} />, text: 'Dashboard', sectionId: 'dashboard' },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-purple-900 to-indigo-900 bg-opacity-70 backdrop-blur-md p-2 shadow-lg flex justify-around items-center h-16">
      {navItems.map((item) => (
        <button
          key={item.sectionId}
          onClick={() => showContent(item.sectionId)}
          className={`flex flex-col items-center justify-center p-2 rounded-lg text-sm font-medium transition-colors duration-200
            ${activeSection === item.sectionId ? 'text-white' : 'text-purple-300 hover:text-purple-100'}`}
        >
          {item.icon}
          <span className="mt-1">{item.text}</span>
        </button>
      ))}
    </div>
  );
};


// LoginPage Component
type LoginPageProps = {
  onLogin: () => void;
};

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState(''); // State for error message

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(''); // Clear previous error messages
    // In a real application, you would validate credentials here
    // For this example, we'll just simulate a successful login
    if (email === 'user@example.com' && password === 'password') {
      onLogin();
    } else {
      setErrorMessage('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black p-4">
      <div className="bg-gray-800 p-8 rounded-xl shadow-2xl border border-gray-700 w-full max-w-md animate-fade-in-up">
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-4xl font-bold">
            <User size={48} />
          </div>
          <h2 className="text-3xl font-bold text-gray-100">Welcome Back!</h2>
          <p className="text-gray-400 mt-2">Sign in to your Content Hub account</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-6">
          {errorMessage && (
            <div className="bg-red-800 text-white text-sm p-3 rounded-lg text-center animate-fade-in">
              {errorMessage}
            </div>
          )}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email Address</label>
            <div className="relative">
              <Mail size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                id="email"
                className="w-full p-3 pl-10 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                placeholder="user@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">Password</label>
            <div className="relative">
              <Lock size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                id="password"
                className="w-full p-3 pl-10 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                placeholder="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-purple-600 text-white p-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors duration-200 shadow-lg transform hover:scale-105"
          >
            Login
          </button>
        </form>
        <p className="text-center text-gray-400 text-sm mt-6">
          Don't have an account? <a href="#" className="text-purple-400 hover:underline">Sign Up</a>
        </p>
      </div>
    </div>
  );
};


// Main App Component
function App() {
  // State to manage the user's login status
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Initial state: not logged in
  // State to manage the currently active content section
  const [activeSection, setActiveSection] = useState('home');
  // State to manage the visibility of the profile dropdown menu
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  // State for monthly income display
  const [monthlyIncome, setMonthlyIncome] = useState('$5,200.00');
  // State for yearly income display
  const [yearlyIncome, setYearlyIncome] = useState('$62,400.00');

  // Ref for the profile menu button and dropdown to handle clicks outside
  const profileMenuRef = useRef<HTMLElement | null>(null);
  const profileButtonRef = useRef<HTMLElement | null>(null);

  // Effect to close the profile menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node) &&
        profileButtonRef.current &&
        !profileButtonRef.current.contains(event.target as Node)
      ) {
        setIsProfileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Function to change the active content section
  const showContent = (sectionId: string) => {
    setActiveSection(sectionId);
  };

  // Function to toggle profile menu visibility
  const toggleProfileMenu = () => {
    setIsProfileMenuOpen(!isProfileMenuOpen);
  };

  // Handle change for monthly income input
  const handleMonthChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedMonth = event.target.value;
    const income = selectedMonth ? (Math.random() * 5000 + 2000).toFixed(2) : '0.00';
    setMonthlyIncome(`$${income}`);
  };

  // Handle change for yearly income input
  const handleYearChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const year = event.target.value;
    const income = year ? (Math.random() * 60000 + 20000).toFixed(2) : '0.00';
    setYearlyIncome(`$${income}`);
  };

  // If not logged in, render the LoginPage
  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  // If logged in, render the main application content
  return (
    <div className="min-h-screen flex flex-col font-sans bg-gradient-to-br from-gray-900 to-black text-gray-100">
      {/* Mobile Header (fixed for small screens) */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-purple-900 to-indigo-900 bg-opacity-70 backdrop-blur-md p-4 flex justify-between items-center rounded-b-lg shadow-md h-16">
        <div className="text-xl font-bold text-purple-300">⚡ Content Hub</div>
        <div className="relative"> {/* Wrapper for profile icon and menu */}
          <button
            id="profileToggle"
            ref={profileButtonRef}
            onClick={toggleProfileMenu}
            className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white focus:outline-none ring-2 ring-purple-400 ring-offset-2 ring-offset-purple-900 hover:ring-offset-0 transition-all duration-200"
          >
            <User size={24} />
          </button>
          {isProfileMenuOpen && (
            <div
              id="profileMenu"
              ref={profileMenuRef}
              className="absolute right-0 mt-2 w-40 bg-gray-800 rounded-lg shadow-xl border border-gray-700 text-sm overflow-hidden z-50 animate-fade-in"
            >
              <a href="#" className="flex items-center px-4 py-2 hover:bg-gray-700 text-gray-200 transition-colors duration-200">
                <User size={16} className="mr-2" /> Edit Profile
              </a>
              <a href="#" className="flex items-center px-4 py-2 hover:bg-gray-700 text-gray-200 transition-colors duration-200">
                <LogOut size={16} className="mr-2" /> Log Out
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Main Layout Container (for desktop: sidebar + content area) */}
      <div className="flex flex-1 md:flex-row pt-16 md:pt-0"> {/* pt-16 to offset mobile header, md:pt-0 for desktop */}
        {/* Sidebar (always fixed, hidden on mobile) */}
        <aside
          className={`hidden md:flex fixed z-40 top-0 left-0 md:w-64 bg-gradient-to-b from-gray-800 to-gray-900 p-6 flex-col justify-between h-screen rounded-r-xl md:rounded-r-none shadow-lg md:shadow-none`}
        >
          <div>
            <div className="text-center mb-10 mt-4">
              <div className="w-24 h-24 bg-purple-600 rounded-full mx-auto mb-2 flex items-center justify-center text-white text-4xl font-bold">
                <User size={48} />
              </div>
              <div className="text-lg font-medium text-gray-200">User Name</div>
              <div className="text-sm text-gray-400">user@example.com</div>
            </div>
            <nav className="space-y-2">
              <NavItem
                icon={<Home size={20} />}
                text="Home"
                sectionId="home"
                activeSection={activeSection}
                onClick={showContent}
              />
              <NavItem
                icon={<Info size={20} />}
                text="About"
                sectionId="about"
                activeSection={activeSection}
                onClick={showContent}
              />
              <NavItem
                icon={<MessageSquare size={20} />}
                text="Chat"
                sectionId="chat"
                activeSection={activeSection}
                onClick={showContent}
              />
              <NavItem
                icon={<LayoutDashboard size={20} />}
                text="Dashboard"
                sectionId="dashboard"
                activeSection={activeSection}
                onClick={showContent}
              />
            </nav>
          </div>
          <div className="text-sm text-gray-400 mt-6">
            <a href="#" className="flex items-center px-3 py-2 rounded-lg hover:bg-gray-700 hover:text-purple-300 transition-colors duration-200">
              <Settings size={18} className="mr-2" />
              Settings
            </a>
          </div>
        </aside>

        {/* Content Area (Desktop Header + Scrollable Main) */}
        <div className="flex-1 flex flex-col md:ml-64"> {/* ml-64 to offset sidebar width on desktop */}
          {/* Desktop Header (fixed for large screens) */}
          <header className="hidden md:flex fixed top-0 right-0 left-64 z-50 bg-gradient-to-r from-purple-900 to-indigo-900 bg-opacity-70 backdrop-blur-md p-4 shadow-md justify-between items-center rounded-bl-xl h-16">
            <div className="text-xl font-bold text-purple-300">⚡ Content Hub</div>
            <div className="relative">
              <button
                id="profileToggle"
                ref={profileButtonRef}
                onClick={toggleProfileMenu}
                className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white focus:outline-none ring-2 ring-purple-400 ring-offset-2 ring-offset-purple-900 hover:ring-offset-0 transition-all duration-200"
              >
                <User size={24} />
              </button>
              {isProfileMenuOpen && (
                <div
                  id="profileMenu"
                  ref={profileMenuRef}
                  className="absolute right-0 mt-2 w-40 bg-gray-800 rounded-lg shadow-xl border border-gray-700 text-sm overflow-hidden z-50 animate-fade-in"
                >
                  <a href="#" className="flex items-center px-4 py-2 hover:bg-gray-700 text-gray-200 transition-colors duration-200">
                    <User size={16} className="mr-2" /> Edit Profile
                  </a>
                  <a href="#" className="flex items-center px-4 py-2 hover:bg-gray-700 text-gray-200 transition-colors duration-200">
                    <LogOut size={16} className="mr-2" /> Log Out
                  </a>
                </div>
              )}
            </div>
          </header>

          {/* Scrollable Main Content */}
          <main id="mainContent" className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 pt-20 pb-16 md:pb-8"> {/* pt-20 for fixed top header, pb-16 for fixed bottom nav on mobile, md:pb-8 to remove extra padding on desktop */}
            {/* Home Section */}
            {activeSection === 'home' && (
              <div id="home" className="content-section bg-gray-800 p-6 rounded-lg shadow-md animate-fade-in border border-gray-700">
                <h1 className="text-3xl font-bold text-gray-100">Welcome to Content Hub</h1>
                <p className="mt-4 text-lg text-gray-300">Select a menu item to get started and explore the features.</p>
              </div>
            )}

            {/* About Section */}
            {activeSection === 'about' && (
              <div id="about" className="content-section bg-gray-800 p-6 rounded-lg shadow-md animate-fade-in border border-gray-700">
                <h2 className="text-3xl font-bold text-gray-100 mb-4">About Content Hub</h2>
                <p className="text-lg text-gray-300 leading-relaxed">
                  Content Hub is a versatile dashboard platform designed to streamline your content management and interactions.
                  Our goal is to provide a seamless and intuitive experience for users to organize, track, and engage with their digital assets.
                  Explore the navigation to discover powerful features tailored to your needs.
                </p>
              </div>
            )}

            {/* Chat Section */}
            {activeSection === 'chat' && (
              <div id="chat" className="content-section bg-gray-800 p-6 rounded-lg shadow-md animate-fade-in border border-gray-700">
                <h2 className="text-3xl font-bold text-gray-100 mb-4">Chat</h2>
                <p className="text-lg text-gray-300">The chat functionality is currently under development and will be available soon. Stay tuned for exciting updates and new ways to connect!</p>
              </div>
            )}

            {/* Dashboard Section */}
            {activeSection === 'dashboard' && (
              <div id="dashboard" className="content-section space-y-6 animate-fade-in">
                <h2 className="text-3xl font-bold text-gray-100">Bank Account Dashboard</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Account Balance Card */}
                  <div className="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700 transform hover:scale-105 transition-transform duration-200">
                    <h3 className="text-sm text-gray-400 font-medium">Account Balance</h3>
                    <p className="text-3xl font-bold text-green-400 mt-2">$12,450.00</p>
                  </div>
                  {/* Total Transactions Card */}
                  <div className="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700 transform hover:scale-105 transition-transform duration-200">
                    <h3 className="text-sm text-gray-400 font-medium">Total Transactions</h3>
                    <p className="text-3xl font-bold text-blue-400 mt-2">$78,300.00</p>
                  </div>
                  {/* Monthly Income Card */}
                  <div className="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700 transform hover:scale-105 transition-transform duration-200">
                    <h3 className="text-sm text-gray-400 font-medium">Monthly Income</h3>
                    <input
                      type="month"
                      id="monthInput"
                      className="mt-3 w-full p-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-700 text-gray-100"
                      onChange={handleMonthChange}
                    />
                    <p id="monthlyIncome" className="text-3xl font-bold text-purple-400 mt-3">{monthlyIncome}</p>
                  </div>
                  {/* Yearly Income Card */}
                  <div className="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700 transform hover:scale-105 transition-transform duration-200">
                    <h3 className="text-sm text-gray-400 font-medium">Yearly Income</h3>
                    <input
                      type="number"
                      id="yearInput"
                      className="mt-3 w-full p-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-700 text-gray-100"
                      placeholder="2025"
                      onChange={handleYearChange}
                    />
                    <p id="yearlyIncome" className="text-3xl font-bold text-indigo-400 mt-3">{yearlyIncome}</p>
                  </div>
                </div>

                {/* Investor List Table */}
                <div className="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700 overflow-x-auto">
                  <h3 className="text-xl font-bold text-gray-100 mb-4">Investor List</h3>
                  <table className="min-w-full text-left border-collapse">
                    <thead className="bg-gray-700">
                      <tr>
                        <th className="py-3 px-4 text-sm font-semibold text-gray-300 uppercase tracking-wider rounded-tl-lg">Name</th>
                        <th className="py-3 px-4 text-sm font-semibold text-gray-300 uppercase tracking-wider">Email</th>
                        <th className="py-3 px-4 text-sm font-semibold text-gray-300 uppercase tracking-wider text-right">Amount Invested</th>
                        <th className="py-3 px-4 text-sm font-semibold text-gray-300 uppercase tracking-wider rounded-tr-lg">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-gray-700 hover:bg-gray-700 transition-colors duration-150">
                        <td className="py-3 px-4 text-gray-200">Alice Johnson</td>
                        <td className="py-3 px-4 text-gray-400">alice@example.com</td>
                        <td className="py-3 px-4 text-gray-200 text-right">$10,000</td>
                        <td className="py-3 px-4 text-gray-400">2025-01-15</td>
                      </tr>
                      <tr className="border-t border-gray-700 hover:bg-gray-700 transition-colors duration-150">
                        <td className="py-3 px-4 text-gray-200">Bob Smith</td>
                        <td className="py-3 px-4 text-gray-400">bob@example.com</td>
                        <td className="py-3 px-4 text-gray-200 text-right">$8,000</td>
                        <td className="py-3 px-4 text-gray-400">2025-02-10</td>
                      </tr>
                      <tr className="border-t border-gray-700 hover:bg-gray-700 transition-colors duration-150">
                        <td className="py-3 px-4 text-gray-200">Carol Davis</td>
                        <td className="py-3 px-4 text-gray-400">carol@example.com</td>
                        <td className="py-3 px-4 text-gray-200 text-right">$5,000</td>
                        <td className="py-3 px-4 text-gray-400">2025-03-05</td>
                      </tr>
                      <tr className="border-t border-gray-700 hover:bg-gray-700 transition-colors duration-150">
                        <td className="py-3 px-4 text-gray-200">David Lee</td>
                        <td className="py-3 px-4 text-gray-400">david@example.com</td>
                        <td className="py-3 px-4 text-gray-200 text-right">$15,000</td>
                        <td className="py-3 px-4 text-gray-400">2025-04-20</td>
                      </tr>
                      <tr className="border-t border-gray-700 hover:bg-gray-700 transition-colors duration-150">
                        <td className="py-3 px-4 text-gray-200">Eva Green</td>
                        <td className="py-3 px-4 text-gray-400">eva@example.com</td>
                        <td className="py-3 px-4 text-gray-200 text-right">$7,500</td>
                        <td className="py-3 px-4 text-gray-400">2025-05-12</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
      {/* Mobile Bottom Navigation */}
      <MobileBottomNav activeSection={activeSection} showContent={showContent} />
    </div>
  );
}

export default App;
