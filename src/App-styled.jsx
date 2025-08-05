import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const CoffeeBookingApp = () => {
  const [currentView, setCurrentView] = useState('login');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState('info'); // 'success', 'error', 'info'
  const [selectedService, setSelectedService] = useState('takeaway'); // 'takeaway', 'dine-in'
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTable, setSelectedTable] = useState(null);
  const [showTableSelection, setShowTableSelection] = useState(false);
  const [orderHistory, setOrderHistory] = useState([]);
  const [activeOrders, setActiveOrders] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('counter');
  const [qrCode, setQrCode] = useState(null);
  const [currentOrderData, setCurrentOrderData] = useState(null);

  // Coffee Menu Data
  const coffeeMenu = [
    {
      id: 1,
      name: 'Classic Espresso',
      price: { takeaway: 120, dineIn: 140 },
      originalPrice: { takeaway: 150, dineIn: 170 },
      description: 'Rich and bold single shot with intense flavor and perfect crema',
      image: '/images/Classic Espresso.jpg',
      rating: 4.8,
      category: 'Espresso',
      bestseller: true,
      veg: true,
      prepTime: '3-5 min',
      calories: 5
    },
    {
      id: 2,
      name: 'Americano',
      price: { takeaway: 140, dineIn: 160 },
      originalPrice: null,
      description: 'Smooth espresso shots topped with hot water for a clean, crisp taste',
      image: '/images/Americano coffee.jpg',
      rating: 4.5,
      category: 'Black Coffee',
      bestseller: false,
      veg: true,
      prepTime: '4-6 min',
      calories: 10
    },
    {
      id: 3,
      name: 'Creamy Latte',
      price: { takeaway: 180, dineIn: 200 },
      originalPrice: { takeaway: 220, dineIn: 240 },
      description: 'Perfectly steamed milk with rich espresso, topped with delicate foam art',
      image: '/images/Creamy Latte coffee.jpg',
      rating: 4.9,
      category: 'Milk Coffee',
      bestseller: true,
      veg: true,
      prepTime: '5-7 min',
      calories: 150
    },
    {
      id: 4,
      name: 'Cappuccino',
      price: { takeaway: 170, dineIn: 190 },
      originalPrice: null,
      description: 'Equal parts espresso, steamed milk and foam for the perfect balance',
      image: '/images/Cappuccino coffee.jpg',
      rating: 4.7,
      category: 'Milk Coffee',
      bestseller: false,
      veg: true,
      prepTime: '5-7 min',
      calories: 120
    },
    {
      id: 5,
      name: 'Chocolate Mocha',
      price: { takeaway: 210, dineIn: 230 },
      originalPrice: { takeaway: 250, dineIn: 270 },
      description: 'Decadent blend of rich chocolate, espresso and steamed milk',
      image: '/images/Chocolate Mocha coffee.webp',
      rating: 4.8,
      category: 'Specialty',
      bestseller: true,
      veg: true,
      prepTime: '6-8 min',
      calories: 280
    },
    {
      id: 6,
      name: 'Caramel Macchiato',
      price: { takeaway: 190, dineIn: 210 },
      originalPrice: null,
      description: 'Vanilla syrup, steamed milk, espresso and caramel drizzle',
      image: '/images/Caramel Macchiato coffee.webp',
      rating: 4.6,
      category: 'Specialty',
      bestseller: false,
      veg: true,
      prepTime: '6-8 min',
      calories: 250
    },
    {
      id: 7,
      name: 'Cold brew',
      price: { takeaway: 160, dineIn: 180 },
      originalPrice: { takeaway: 200, dineIn: 220 },
      description: 'Smooth, less acidic coffee brewed cold for 12 hours',
      image: '/images/Cold brew coffee.jpg',
      rating: 4.4,
      category: 'Cold Coffee',
      bestseller: false,
      veg: true,
      prepTime: '2-3 min',
      calories: 15
    },
    {
      id: 8,
      name: 'Iced Latte',
      price: { takeaway: 200, dineIn: 220 },
      originalPrice: null,
      description: 'Chilled espresso with cold milk over ice, perfect for hot days',
      image: '/images/Iced Latte coffee.jpg',
      rating: 4.7,
      category: 'Cold Coffee',
      bestseller: true,
      veg: true,
      prepTime: '4-5 min',
      calories: 140
    },
    {
      id: 9,
      name: 'Frappuccino',
      price: { takeaway: 220, dineIn: 240 },
      originalPrice: { takeaway: 260, dineIn: 280 },
      description: 'Blended coffee drink with ice, milk, and whipped cream',
      image: '/images/Frappuccino coffee.jpg',
      rating: 4.6,
      category: 'Cold Coffee',
      bestseller: true,
      veg: true,
      prepTime: '5-7 min',
      calories: 320
    },
    {
      id: 10,
      name: 'Turkish Coffee',
      price: { takeaway: 150, dineIn: 170 },
      originalPrice: null,
      description: 'Traditional finely ground coffee with rich, intense flavor',
      image: '/images/Turkish Coffee.jpg',
      rating: 4.3,
      category: 'Specialty',
      bestseller: false,
      veg: true,
      prepTime: '8-10 min',
      calories: 20
    }
  ];

  // Service options
  const serviceOptions = [
    {
      id: 'takeaway',
      name: 'Take Away',
      icon: '🥤',
      description: 'Quick pickup, perfect for on-the-go',
      discount: '10% OFF',
      time: '5-10 min',
      features: ['Eco-friendly packaging', 'Quick service', 'Mobile order ready']
    },
    {
      id: 'dine-in',
      name: 'Dine In',
      icon: '🪑',
      description: 'Relax and enjoy in our cozy cafe',
      discount: 'Free WiFi + Table Service',
      time: '15-20 min',
      features: ['Comfortable seating', 'Free WiFi', 'Ceramic cups', 'Latte art', 'Table service']
    }
  ];

  // Table options for dine-in
  const tableOptions = [
    { id: 1, name: 'Table 1', seats: 2, location: 'Window side', available: true },
    { id: 2, name: 'Table 2', seats: 4, location: 'Center area', available: true },
    { id: 3, name: 'Table 3', seats: 2, location: 'Corner cozy', available: false },
    { id: 4, name: 'Table 4', seats: 6, location: 'Family section', available: true },
    { id: 5, name: 'Table 5', seats: 2, location: 'Quiet zone', available: true },
    { id: 6, name: 'Table 6', seats: 4, location: 'Near counter', available: true },
    { id: 7, name: 'Table 7', seats: 2, location: 'Outdoor patio', available: true },
    { id: 8, name: 'Table 8', seats: 8, location: 'Group area', available: false },
    { id: 9, name: 'Table 9', seats: 2, location: 'Bar seating', available: true },
    { id: 10, name: 'Table 10', seats: 4, location: 'Garden view', available: true }
  ];

  // Cart functions
  const addToCart = (coffee, serviceType = selectedService) => {
    // Check if dine-in is selected but no table is chosen
    if (serviceType === 'dine-in' && !selectedTable) {
      setShowTableSelection(true);
      showMessage('Please select a table for dine-in service', 'info');
      return;
    }

    const priceKey = serviceType === 'takeaway' ? 'takeaway' : 'dineIn';
    const price = coffee.price[priceKey];

    const existingItem = cart.find(item => item.id === coffee.id && item.serviceType === serviceType);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === coffee.id && item.serviceType === serviceType
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, {
        ...coffee,
        quantity: 1,
        serviceType,
        selectedPrice: price,
        priceKey,
        tableNumber: serviceType === 'dine-in' ? selectedTable?.id : null
      }]);
    }
  };

  const updateQuantity = (id, serviceType, change) => {
    setCart(cart.map(item => {
      if (item.id === id && item.serviceType === serviceType) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + (item.selectedPrice * item.quantity), 0);
  };

  const getFilteredCoffees = () => {
    if (selectedCategory === 'All') {
      return coffeeMenu;
    } else if (selectedCategory === 'Bestsellers') {
      return coffeeMenu.filter(coffee => coffee.bestseller);
    } else {
      return coffeeMenu.filter(coffee => coffee.category === selectedCategory);
    }
  };

  // Fetch order history
  const fetchOrderHistory = async () => {
    if (!user?.email) return;

    setLoadingHistory(true);
    try {
      const response = await fetch(`${API_URL}/orders/history/${encodeURIComponent(user.email)}`);
      const data = await response.json();

      if (response.ok) {
        setOrderHistory(data.orders || []);
      } else {
        showMessage('Failed to load order history', 'error');
      }
    } catch (error) {
      showMessage('Error loading order history', 'error');
    }
    setLoadingHistory(false);
  };

  // Fetch active orders status
  const fetchActiveOrders = async () => {
    if (!user?.email) return;

    setLoadingStatus(true);
    try {
      const response = await fetch(`${API_URL}/orders/status/${encodeURIComponent(user.email)}`);
      const data = await response.json();

      if (response.ok) {
        setActiveOrders(data.active_orders || []);
      } else {
        showMessage('Failed to load order status', 'error');
      }
    } catch (error) {
      showMessage('Error loading order status', 'error');
    }
    setLoadingStatus(false);
  };

  // Update order status (for customer actions)
  const updateOrderStatus = async (orderId, newStatus) => {
    console.log('updateOrderStatus called with:', { orderId, newStatus, userEmail: user?.email });
    console.log('API_URL:', API_URL);

    try {
      const requestData = {
        email: user.email,
        orderId: orderId,
        status: newStatus
      };

      console.log('Sending request to:', `${API_URL}/orders/update-status`);
      console.log('Request data:', requestData);

      const response = await fetch(`${API_URL}/orders/update-status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(requestData)
      });

      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Response error text:', errorText);
        throw new Error(`HTTP error! status: ${response.status}, text: ${errorText}`);
      }

      const result = await response.json();
      console.log('Response result:', result);

      if (result.success) {
        showMessage(`Order ${newStatus.toLowerCase()} successfully! ✅`, 'success');
        // Refresh data without changing views
        await fetchActiveOrders();
        await fetchOrderHistory();
      } else {
        showMessage(result.message || 'Failed to update order status', 'error');
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      showMessage(`Error updating order status: ${error.message}`, 'error');
    }
  };

  // Show message function
  const showMessage = (msg, type = 'info') => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => setMessage(null), 5000);
  };

  // Handle Registration
  const handleRegister = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    const phone = formData.get('phone').trim();

    // Validation
    if (!name || !email || !password || !phone) {
      showMessage('Please fill in all fields', 'error');
      return;
    }

    if (password !== confirmPassword) {
      showMessage('Passwords do not match', 'error');
      return;
    }

    if (password.length < 6) {
      showMessage('Password must be at least 6 characters', 'error');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, phone })
      });

      const data = await response.json();

      if (data.success) {
        showMessage(data.message, 'success');
        setTimeout(() => setCurrentView('login'), 2000);
      } else {
        showMessage(data.message, 'error');
      }
    } catch (error) {
      showMessage('Registration failed. Please try again.', 'error');
    }
    setLoading(false);
  };

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get('email').trim();
    const password = formData.get('password');

    if (!email || !password) {
      showMessage('Please enter both email and password', 'error');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (data.success) {
        setUser(data.user);
        showMessage(data.message, 'success');
        setTimeout(() => setCurrentView('menu'), 1000);
      } else {
        showMessage(data.message, 'error');
      }
    } catch (error) {
      showMessage('Login failed. Please check your connection.', 'error');
    }
    setLoading(false);
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fef3e2 0%, #fef3e2 25%, #fef7ed 50%, #fffbeb 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      position: 'relative',
      overflow: 'hidden'
    },
    blob1: {
      position: 'absolute',
      top: '-10rem',
      right: '-10rem',
      width: '20rem',
      height: '20rem',
      background: '#fed7aa',
      borderRadius: '50%',
      filter: 'blur(40px)',
      opacity: 0.7,
      animation: 'blob 7s infinite'
    },
    blob2: {
      position: 'absolute',
      bottom: '-10rem',
      left: '-10rem',
      width: '20rem',
      height: '20rem',
      background: '#fde68a',
      borderRadius: '50%',
      filter: 'blur(40px)',
      opacity: 0.7,
      animation: 'blob 7s infinite 2s'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(10px)',
      borderRadius: '1.5rem',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      padding: '2.5rem',
      width: '100%',
      maxWidth: '28rem',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      position: 'relative',
      zIndex: 10,
      transform: 'scale(1)',
      transition: 'all 0.3s ease',
      animation: 'fadeIn 0.5s ease-in-out'
    },
    logo: {
      width: '6rem',
      height: '6rem',
      background: 'linear-gradient(135deg, #fb923c, #f59e0b)',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 1.5rem',
      boxShadow: '0 10px 25px rgba(251, 146, 60, 0.3)',
      animation: 'bounceIn 0.6s ease-out'
    },
    title: {
      fontSize: '3rem',
      fontWeight: 'bold',
      background: 'linear-gradient(135deg, #ea580c, #d97706)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      textAlign: 'center',
      marginBottom: '0.75rem'
    },
    subtitle: {
      color: '#6b7280',
      fontSize: '1.125rem',
      textAlign: 'center',
      marginBottom: '1rem'
    },
    input: {
      width: '100%',
      padding: '1rem 1.5rem',
      background: 'rgba(249, 250, 251, 0.8)',
      border: '2px solid #e5e7eb',
      borderRadius: '1rem',
      fontSize: '1rem',
      color: '#374151',
      transition: 'all 0.3s ease',
      marginBottom: '1rem'
    },
    inputFocus: {
      outline: 'none',
      borderColor: '#fb923c',
      background: 'white',
      boxShadow: '0 0 0 4px rgba(251, 146, 60, 0.1)'
    },
    button: {
      width: '100%',
      background: 'linear-gradient(135deg, #f97316, #f59e0b)',
      color: 'white',
      padding: '1rem',
      borderRadius: '1rem',
      fontSize: '1.125rem',
      fontWeight: 'bold',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 10px 25px rgba(249, 115, 22, 0.3)',
      marginTop: '1rem'
    },
    buttonHover: {
      background: 'linear-gradient(135deg, #ea580c, #d97706)',
      transform: 'scale(1.02)',
      boxShadow: '0 20px 40px rgba(249, 115, 22, 0.4)'
    },
    quickButtons: {
      display: 'flex',
      gap: '0.75rem',
      marginTop: '1rem'
    },
    quickButton: {
      flex: 1,
      background: '#f3f4f6',
      color: '#374151',
      padding: '0.75rem',
      borderRadius: '0.75rem',
      fontSize: '0.875rem',
      fontWeight: '500',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    },
    demoText: {
      textAlign: 'center',
      marginTop: '2rem',
      color: '#6b7280',
      fontSize: '0.875rem',
      background: '#f3f4f6',
      borderRadius: '9999px',
      padding: '0.5rem 1rem',
      display: 'inline-block'
    },
    message: {
      padding: '1rem',
      borderRadius: '0.75rem',
      marginBottom: '1rem',
      fontSize: '0.875rem',
      fontWeight: '500'
    },
    messageSuccess: {
      background: '#dcfce7',
      color: '#166534',
      border: '1px solid #bbf7d0'
    },
    messageError: {
      background: '#fef2f2',
      color: '#dc2626',
      border: '1px solid #fecaca'
    },
    messageInfo: {
      background: '#eff6ff',
      color: '#2563eb',
      border: '1px solid #bfdbfe'
    },
    linkButton: {
      background: 'none',
      border: 'none',
      color: '#f97316',
      textDecoration: 'underline',
      cursor: 'pointer',
      fontSize: '0.875rem',
      padding: '0.25rem'
    },
    formRow: {
      display: 'flex',
      gap: '1rem'
    },
    formCol: {
      flex: 1
    }
  };

  const keyframes = `
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes bounceIn {
      0% { transform: scale(0.3); opacity: 0; }
      50% { transform: scale(1.05); }
      70% { transform: scale(0.9); }
      100% { transform: scale(1); opacity: 1; }
    }
    @keyframes blob {
      0% { transform: translate(0px, 0px) scale(1); }
      33% { transform: translate(30px, -50px) scale(1.1); }
      66% { transform: translate(-20px, 20px) scale(0.9); }
      100% { transform: translate(0px, 0px) scale(1); }
    }
    @keyframes glow {
      0%, 100% { box-shadow: 0 0 20px rgba(139, 69, 19, 0.3); }
      50% { box-shadow: 0 0 30px rgba(139, 69, 19, 0.6); }
    }
    @keyframes shimmer {
      0% { background-position: -200px 0; }
      100% { background-position: calc(200px + 100%) 0; }
    }
    @keyframes wiggle {
      0%, 7% { transform: rotateZ(0); }
      15% { transform: rotateZ(-15deg); }
      20% { transform: rotateZ(10deg); }
      25% { transform: rotateZ(-10deg); }
      30% { transform: rotateZ(6deg); }
      35% { transform: rotateZ(-4deg); }
      40%, 100% { transform: rotateZ(0); }
    }
    @keyframes heartbeat {
      0%, 50%, 100% { transform: scale(1); }
      25%, 75% { transform: scale(1.1); }
    }
    @keyframes slideInLeft {
      from { opacity: 0; transform: translateX(-50px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes slideInRight {
      from { opacity: 0; transform: translateX(50px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.7; }
    }
    @keyframes bounce {
      0%, 20%, 53%, 80%, 100% { transform: translateY(0); }
      40%, 43% { transform: translateY(-10px); }
      70% { transform: translateY(-5px); }
    }
  `;

  // Registration Form
  if (currentView === 'register') {
    return (
      <>
        <style>{keyframes}</style>
        <div style={styles.container}>
          <div style={styles.blob1}></div>
          <div style={styles.blob2}></div>

          <div style={styles.card}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{
                ...styles.logo,
                background: 'linear-gradient(135deg, #8b4513, #d2691e)',
                padding: '0.5rem'
              }}>
                <img
                  src="/images/logo-image.png"
                  alt="BrewMaster Logo"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '50%'
                  }}
                  onError={(e) => {
                    // Fallback to emoji if logo fails to load
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div style="
                        width: 100%;
                        height: 100%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 2rem;
                        color: white;
                        font-weight: bold;
                      ">☕</div>
                    `;
                  }}
                />
              </div>
              <h1 style={styles.title}>Join BrewMaster</h1>
              <p style={styles.subtitle}>Create your account to start ordering</p>
            </div>

            {message && (
              <div style={{
                ...styles.message,
                ...(messageType === 'success' ? styles.messageSuccess :
                   messageType === 'error' ? styles.messageError : styles.messageInfo)
              }}>
                {message}
              </div>
            )}

            <form onSubmit={handleRegister}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.75rem' }}>
                    <span style={{ marginRight: '0.5rem' }}>👤</span>
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    style={styles.input}
                    placeholder="Enter your full name"
                    required
                    onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                    onBlur={(e) => Object.assign(e.target.style, styles.input)}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.75rem' }}>
                    <span style={{ marginRight: '0.5rem' }}>📧</span>
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    style={styles.input}
                    placeholder="Enter your email"
                    required
                    onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                    onBlur={(e) => Object.assign(e.target.style, styles.input)}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.75rem' }}>
                    <span style={{ marginRight: '0.5rem' }}>📱</span>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    style={styles.input}
                    placeholder="Enter your phone number"
                    required
                    onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                    onBlur={(e) => Object.assign(e.target.style, styles.input)}
                  />
                </div>

                <div style={styles.formRow}>
                  <div style={styles.formCol}>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.75rem' }}>
                      <span style={{ marginRight: '0.5rem' }}>🔒</span>
                      Password
                    </label>
                    <input
                      type="password"
                      name="password"
                      style={styles.input}
                      placeholder="Create password"
                      required
                      minLength="6"
                      onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                      onBlur={(e) => Object.assign(e.target.style, styles.input)}
                    />
                  </div>

                  <div style={styles.formCol}>
                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.75rem' }}>
                      <span style={{ marginRight: '0.5rem' }}>🔒</span>
                      Confirm
                    </label>
                    <input
                      type="password"
                      name="confirmPassword"
                      style={styles.input}
                      placeholder="Confirm password"
                      required
                      onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                      onBlur={(e) => Object.assign(e.target.style, styles.input)}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  style={{
                    ...styles.button,
                    opacity: loading ? 0.7 : 1,
                    cursor: loading ? 'not-allowed' : 'pointer'
                  }}
                  disabled={loading}
                  onMouseEnter={(e) => !loading && Object.assign(e.target.style, styles.buttonHover)}
                  onMouseLeave={(e) => !loading && Object.assign(e.target.style, styles.button)}
                >
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {loading ? '⏳' : '🚀'}
                    <span style={{ marginLeft: '0.5rem' }}>
                      {loading ? 'Creating Account...' : 'Create Account'}
                    </span>
                  </span>
                </button>
              </div>
            </form>

            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                Already have an account?{' '}
                <button
                  style={styles.linkButton}
                  onClick={() => setCurrentView('login')}
                >
                  Sign In
                </button>
              </p>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Login Form
  if (currentView === 'login') {
    return (
      <>
        <style>{keyframes}</style>
        <div style={styles.container}>
          <div style={styles.blob1}></div>
          <div style={styles.blob2}></div>

          <div style={styles.card}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{
                ...styles.logo,
                background: 'linear-gradient(135deg, #8b4513, #d2691e)',
                padding: '0.5rem'
              }}>
                <img
                  src="/images/logo-image.png"
                  alt="BrewMaster Logo"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '50%'
                  }}
                  onError={(e) => {
                    // Fallback to emoji if logo fails to load
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div style="
                        width: 100%;
                        height: 100%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 2rem;
                        color: white;
                        font-weight: bold;
                      ">☕</div>
                    `;
                  }}
                />
              </div>
              <p style={{ ...styles.subtitle, color: '#6F4E37' }}>Welcome to BrewMaster</p>
              <p style={styles.subtitle}>Sign in to your BrewMaster account</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem', marginTop: '1rem' }}>
                <span style={{ color: '#fbbf24' }}>⭐⭐⭐⭐⭐</span>
                <span style={{ fontSize: '0.875rem', color: '#6b7280', marginLeft: '0.5rem' }}>4.9/5 (2,400+ reviews)</span>
              </div>
            </div>

            {message && (
              <div style={{
                ...styles.message,
                ...(messageType === 'success' ? styles.messageSuccess :
                   messageType === 'error' ? styles.messageError : styles.messageInfo)
              }}>
                {message}
              </div>
            )}

            <form onSubmit={handleLogin}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.75rem' }}>
                    <span style={{ marginRight: '0.5rem' }}>📧</span>
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    style={styles.input}
                    placeholder="Enter your email"
                    required
                    onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                    onBlur={(e) => Object.assign(e.target.style, styles.input)}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.75rem' }}>
                    <span style={{ marginRight: '0.5rem' }}>🔒</span>
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    style={styles.input}
                    placeholder="Enter your password"
                    required
                    onFocus={(e) => Object.assign(e.target.style, styles.inputFocus)}
                    onBlur={(e) => Object.assign(e.target.style, styles.input)}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    ...styles.button,
                    opacity: loading ? 0.7 : 1,
                    cursor: loading ? 'not-allowed' : 'pointer'
                  }}
                  disabled={loading}
                  onMouseEnter={(e) => !loading && Object.assign(e.target.style, styles.buttonHover)}
                  onMouseLeave={(e) => !loading && Object.assign(e.target.style, styles.button)}
                >
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {loading ? '⏳' : '☕'}
                    <span style={{ marginLeft: '0.5rem' }}>
                      {loading ? 'Signing In...' : 'Sign In & Start brewing'}
                    </span>
                  </span>
                </button>
              </div>
            </form>

            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                Don't have an account?{' '}
                <button
                  style={styles.linkButton}
                  onClick={() => setCurrentView('register')}
                >
                  Register Now
                </button>
              </p>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Menu/Dashboard View
  return (
    <>
      <style>{keyframes}</style>
      <div style={{
        minHeight: '100vh',
        background: `
          linear-gradient(135deg, rgba(139, 69, 19, 0.03) 0%, rgba(160, 82, 45, 0.05) 30%, rgba(210, 180, 140, 0.08) 70%, rgba(245, 222, 179, 0.1) 100%),
          radial-gradient(circle at 20% 80%, rgba(139, 69, 19, 0.08) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(160, 82, 45, 0.06) 0%, transparent 50%),
          url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><circle cx="40" cy="40" r="1.5" fill="%23D2B48C" opacity="0.15"/><circle cx="20" cy="20" r="0.8" fill="%238B4513" opacity="0.08"/><circle cx="60" cy="60" r="0.8" fill="%23A0522D" opacity="0.08"/><circle cx="10" cy="70" r="0.5" fill="%23CD853F" opacity="0.06"/><circle cx="70" cy="10" r="0.5" fill="%23DEB887" opacity="0.06"/></svg>'),
          #FFF8F0
        `,
        backgroundSize: '100% 100%, 100% 100%, 100% 100%, 80px 80px, 100% 100%',
        paddingBottom: '2rem',
        position: 'relative'
      }}>
        {/* Header */}
        <div style={{
          background: `
            linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 248, 240, 0.98) 50%, rgba(245, 222, 179, 0.9) 100%),
            url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="0.8" fill="%23D2B48C" opacity="0.1"/><circle cx="10" cy="30" r="0.4" fill="%238B4513" opacity="0.05"/><circle cx="30" cy="10" r="0.4" fill="%23A0522D" opacity="0.05"/></svg>')
          `,
          backgroundSize: '100% 100%, 40px 40px',
          borderRadius: '0 0 2rem 2rem',
          padding: '1.5rem 2rem',
          marginBottom: '2rem',
          boxShadow: '0 15px 35px rgba(139, 69, 19, 0.2), 0 5px 15px rgba(160, 82, 45, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          border: '1px solid rgba(139, 69, 19, 0.15)',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '4rem',
              height: '4rem',
              borderRadius: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 25px rgba(139, 69, 19, 0.2)',
              animation: 'float 3s ease-in-out infinite',
              background: 'linear-gradient(135deg, #8b4513, #d2691e)',
              padding: '0.25rem',
              overflow: 'hidden'
            }}>
              <img
                src="/images/logo-image.png"
                alt="BrewMaster Logo"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: '0.75rem'
                }}
                onError={(e) => {
                  // Fallback to emoji if logo fails to load
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = `
                    <div style="
                      width: 100%;
                      height: 100%;
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      font-size: 2rem;
                      color: white;
                      font-weight: bold;
                    ">☕</div>
                  `;
                }}
              />
            </div>
            <div>
              <h1 style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                background: 'linear-gradient(135deg, #8b4513, #d2691e, #cd853f)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textShadow: '0 2px 4px rgba(139, 69, 19, 0.1)',
                animation: 'slideInLeft 0.8s ease-out',
                margin: 0
              }}>
                BrewMaster Cafe
              </h1>
              <p style={{
                fontSize: '0.875rem',
                color: '#8b4513',
                margin: 0,
                fontWeight: '500',
                animation: 'slideInLeft 0.8s ease-out 0.2s both'
              }}>
                ☕ Premium Coffee Experience ☕
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {/* Table Selection Button (for dine-in) */}
            {selectedService === 'dine-in' && (
              <button
                onClick={() => setShowTableSelection(true)}
                style={{
                  background: selectedTable
                    ? 'linear-gradient(135deg, #10b981, #059669)'
                    : 'linear-gradient(135deg, #f97316, #f59e0b)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.75rem',
                  padding: '0.75rem 1rem',
                  fontSize: '0.875rem',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 15px rgba(249, 115, 22, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'scale(1)';
                }}
              >
                🪑 {selectedTable ? `Table ${selectedTable.id}` : 'Select Table'}
              </button>
            )}

            {/* Navigation Buttons */}
            <button
              onClick={() => {
                setCurrentView('status');
                fetchActiveOrders();
              }}
              style={{
                background: 'linear-gradient(135deg, #dc2626, #ef4444, #f87171)',
                color: 'white',
                border: 'none',
                borderRadius: '1rem',
                padding: '0.875rem 1.25rem',
                fontSize: '0.875rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 6px 20px rgba(220, 38, 38, 0.4)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px) scale(1.05)';
                e.target.style.boxShadow = '0 8px 25px rgba(210, 105, 30, 0.5)';
                e.target.style.background = 'linear-gradient(135deg, #D2691E, #FF8C00, #FF7F50)';
                e.target.style.animation = 'heartbeat 0.6s ease-in-out';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0) scale(1)';
                e.target.style.boxShadow = '0 6px 20px rgba(220, 38, 38, 0.4)';
                e.target.style.background = 'linear-gradient(135deg, #dc2626, #ef4444, #f87171)';
                e.target.style.animation = 'none';
              }}
            >
              <span style={{ fontSize: '1rem' }}>📊</span>
              Status
            </button>

            <button
              onClick={() => {
                setCurrentView('history');
                fetchOrderHistory();
              }}
              style={{
                background: 'linear-gradient(135deg, #7c3aed, #8b5cf6, #a78bfa)',
                color: 'white',
                border: 'none',
                borderRadius: '1rem',
                padding: '0.875rem 1.25rem',
                fontSize: '0.875rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 6px 20px rgba(124, 58, 237, 0.4)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px) scale(1.05)';
                e.target.style.boxShadow = '0 8px 25px rgba(124, 58, 237, 0.5)';
                e.target.style.animation = 'wiggle 0.8s ease-in-out';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0) scale(1)';
                e.target.style.boxShadow = '0 6px 20px rgba(124, 58, 237, 0.4)';
                e.target.style.animation = 'none';
              }}
            >
              <span style={{ fontSize: '1rem' }}>📚</span>
              History
            </button>

            {/* Cart Icon */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setCurrentView('cart')}
                style={{
                  background: 'linear-gradient(135deg, #059669, #10b981, #34d399)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '1rem',
                  padding: '1rem',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 6px 20px rgba(5, 150, 105, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-3px) scale(1.1)';
                  e.target.style.boxShadow = '0 10px 30px rgba(5, 150, 105, 0.5)';
                  e.target.style.animation = 'wiggle 0.6s ease-in-out';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0) scale(1)';
                  e.target.style.boxShadow = '0 6px 20px rgba(5, 150, 105, 0.4)';
                  e.target.style.animation = 'none';
                }}
              >
                🛒
              </button>
              {cart.length > 0 && (
                <div style={{
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  background: 'linear-gradient(135deg, #ef4444, #f87171)',
                  color: 'white',
                  borderRadius: '50%',
                  width: '28px',
                  height: '28px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.875rem',
                  fontWeight: 'bold',
                  animation: 'heartbeat 1.5s infinite',
                  boxShadow: '0 4px 15px rgba(239, 68, 68, 0.4)',
                  border: '2px solid white'
                }}>
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </div>
              )}
            </div>

            <div style={{
              background: '#f3f4f6',
              borderRadius: '0.75rem',
              padding: '0.5rem 1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <span style={{ fontSize: '1.25rem' }}>👤</span>
              <span style={{ fontSize: '0.875rem', fontWeight: '500', color: '#374151' }}>
                Hi, {user?.name || 'User'}
              </span>
            </div>

            <button
              onClick={() => {
                setUser(null);
                setCart([]);
                setCurrentView('login');
                showMessage('Logged out successfully', 'info');
              }}
              style={{
                background: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '0.5rem',
                padding: '0.5rem 1rem',
                fontSize: '0.875rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => e.target.style.background = '#dc2626'}
              onMouseLeave={(e) => e.target.style.background = '#ef4444'}
            >
              Logout
            </button>
          </div>
        </div>

        <div style={{ padding: '0 2rem' }}>
          {/* Service Selection */}
          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              textAlign: 'center',
              marginBottom: '1rem',
              background: 'linear-gradient(135deg, #ea580c, #d97706)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              How would you like your coffee?
            </h2>
            <p style={{
              textAlign: 'center',
              color: '#6b7280',
              fontSize: '1.125rem',
              marginBottom: '2rem'
            }}>
              Choose your preferred service option
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1.5rem',
              maxWidth: '1200px',
              margin: '0 auto'
            }}>
              {serviceOptions.map((service) => (
                <div
                  key={service.id}
                  onClick={() => setSelectedService(service.id)}
                  style={{
                    background: selectedService === service.id
                      ? `
                        linear-gradient(135deg, #8b4513, #d2691e, #cd853f),
                        url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="1" fill="%23FFFFFF" opacity="0.1"/><circle cx="10" cy="30" r="0.5" fill="%23FFFFFF" opacity="0.05"/><circle cx="30" cy="10" r="0.5" fill="%23FFFFFF" opacity="0.05"/></svg>')
                      `
                      : `
                        linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 248, 240, 0.9)),
                        url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="1" fill="%23D2B48C" opacity="0.1"/><circle cx="10" cy="30" r="0.5" fill="%238B4513" opacity="0.05"/><circle cx="30" cy="10" r="0.5" fill="%23A0522D" opacity="0.05"/></svg>')
                      `,
                    backgroundSize: selectedService === service.id ? '100% 100%, 40px 40px' : '100% 100%, 40px 40px',
                    color: selectedService === service.id ? 'white' : '#8b4513',
                    borderRadius: '2rem',
                    padding: '2.5rem',
                    cursor: 'pointer',
                    transition: 'all 0.4s ease',
                    boxShadow: selectedService === service.id
                      ? '0 25px 50px rgba(139, 69, 19, 0.4), 0 10px 25px rgba(210, 105, 30, 0.2)'
                      : '0 15px 35px rgba(139, 69, 19, 0.1), 0 5px 15px rgba(160, 82, 45, 0.05)',
                    border: selectedService === service.id
                      ? '3px solid #cd853f'
                      : '3px solid rgba(139, 69, 19, 0.2)',
                    transform: selectedService === service.id ? 'scale(1.05)' : 'scale(1)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={(e) => {
                    if (selectedService !== service.id) {
                      e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                      e.currentTarget.style.boxShadow = '0 20px 40px rgba(210, 105, 30, 0.25), 0 10px 20px rgba(139, 69, 19, 0.15)';
                      e.currentTarget.style.background = `
                        linear-gradient(135deg, rgba(255, 248, 240, 0.98), rgba(245, 222, 179, 0.95)),
                        url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="1" fill="%23D2B48C" opacity="0.15"/><circle cx="10" cy="30" r="0.5" fill="%238B4513" opacity="0.08"/><circle cx="30" cy="10" r="0.5" fill="%23A0522D" opacity="0.08"/></svg>')
                      `;
                      e.currentTarget.style.borderColor = 'rgba(210, 105, 30, 0.4)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedService !== service.id) {
                      e.currentTarget.style.transform = 'translateY(0) scale(1)';
                      e.currentTarget.style.boxShadow = '0 15px 35px rgba(139, 69, 19, 0.1), 0 5px 15px rgba(160, 82, 45, 0.05)';
                      e.currentTarget.style.background = `
                        linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 248, 240, 0.9)),
                        url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="1" fill="%23D2B48C" opacity="0.1"/><circle cx="10" cy="30" r="0.5" fill="%238B4513" opacity="0.05"/><circle cx="30" cy="10" r="0.5" fill="%23A0522D" opacity="0.05"/></svg>')
                      `;
                      e.currentTarget.style.borderColor = 'rgba(139, 69, 19, 0.2)';
                    }
                  }}
                >
                  {selectedService === service.id && (
                    <div style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      background: 'rgba(255, 255, 255, 0.2)',
                      borderRadius: '50%',
                      width: '2rem',
                      height: '2rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1rem'
                    }}>
                      ✓
                    </div>
                  )}

                  <div style={{ textAlign: 'center' }}>
                    <div style={{
                      fontSize: '4rem',
                      marginBottom: '1rem',
                      filter: selectedService === service.id ? 'brightness(1.2)' : 'none'
                    }}>
                      {service.icon}
                    </div>
                    <h3 style={{
                      fontSize: '1.5rem',
                      fontWeight: 'bold',
                      marginBottom: '0.5rem'
                    }}>
                      {service.name}
                    </h3>
                    <p style={{
                      fontSize: '1rem',
                      marginBottom: '1rem',
                      opacity: selectedService === service.id ? 0.9 : 0.7
                    }}>
                      {service.description}
                    </p>

                    <div style={{
                      background: selectedService === service.id
                        ? 'rgba(255, 255, 255, 0.2)'
                        : '#f97316',
                      color: selectedService === service.id ? 'white' : 'white',
                      borderRadius: '1rem',
                      padding: '0.5rem 1rem',
                      fontSize: '0.875rem',
                      fontWeight: 'bold',
                      marginBottom: '1rem',
                      display: 'inline-block'
                    }}>
                      {service.discount}
                    </div>

                    <div style={{
                      fontSize: '0.875rem',
                      opacity: selectedService === service.id ? 0.9 : 0.6,
                      marginBottom: '1rem'
                    }}>
                      🕒 {service.time}
                    </div>

                    <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>
                      {service.features.map((feature, index) => (
                        <div key={index} style={{ marginBottom: '0.25rem' }}>
                          • {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Category Filters */}
          <div style={{ marginBottom: '2rem' }}>
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              flexWrap: 'wrap',
              marginBottom: '2rem'
            }}>
              {['All', 'Bestsellers', 'Espresso', 'Milk Coffee', 'Cold Coffee', 'Specialty'].map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  style={{
                    padding: '0.75rem 1.5rem',
                    borderRadius: '2rem',
                    border: 'none',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    background: selectedCategory === category
                      ? 'linear-gradient(135deg, #f97316, #f59e0b)'
                      : 'white',
                    color: selectedCategory === category ? 'white' : '#374151',
                    boxShadow: selectedCategory === category
                      ? '0 8px 20px rgba(249, 115, 22, 0.3)'
                      : '0 4px 10px rgba(0, 0, 0, 0.1)',
                    transform: selectedCategory === category ? 'scale(1.05)' : 'scale(1)'
                  }}
                  onMouseEnter={(e) => {
                    if (selectedCategory !== category) {
                      e.target.style.transform = 'scale(1.05)';
                      e.target.style.boxShadow = '0 6px 15px rgba(0, 0, 0, 0.15)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedCategory !== category) {
                      e.target.style.transform = 'scale(1)';
                      e.target.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.1)';
                    }
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Coffee Menu */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2rem',
            maxWidth: '1400px',
            margin: '0 auto'
          }}>
            {getFilteredCoffees().map((coffee, index) => {
              const priceKey = selectedService === 'takeaway' ? 'takeaway' : 'dineIn';
              const currentPrice = coffee.price[priceKey];
              const originalPrice = coffee.originalPrice ? coffee.originalPrice[priceKey] : null;
              const cartItem = cart.find(item => item.id === coffee.id && item.serviceType === selectedService);

              return (
                <div
                  key={`${coffee.id}-${selectedService}`}
                  style={{
                    background: `
                      linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 248, 240, 0.9) 100%),
                      url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30"><circle cx="15" cy="15" r="0.5" fill="%23D2B48C" opacity="0.08"/><circle cx="5" cy="25" r="0.3" fill="%238B4513" opacity="0.04"/><circle cx="25" cy="5" r="0.3" fill="%23A0522D" opacity="0.04"/></svg>')
                    `,
                    backgroundSize: '100% 100%, 30px 30px',
                    borderRadius: '2rem',
                    padding: '1.5rem',
                    boxShadow: '0 10px 30px rgba(139, 69, 19, 0.15), 0 5px 15px rgba(160, 82, 45, 0.08)',
                    transition: 'all 0.4s ease',
                    position: 'relative',
                    overflow: 'hidden',
                    animation: `fadeIn 0.5s ease-out ${index * 0.1}s both`,
                    border: '1px solid rgba(139, 69, 19, 0.1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)';
                    e.currentTarget.style.boxShadow = '0 25px 50px rgba(139, 69, 19, 0.25), 0 10px 25px rgba(210, 105, 30, 0.15)';
                    e.currentTarget.style.background = `
                      linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(255, 248, 240, 0.95) 100%),
                      url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30"><circle cx="15" cy="15" r="0.5" fill="%23D2B48C" opacity="0.12"/><circle cx="5" cy="25" r="0.3" fill="%238B4513" opacity="0.08"/><circle cx="25" cy="5" r="0.3" fill="%23A0522D" opacity="0.08"/></svg>')
                    `;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(139, 69, 19, 0.15), 0 5px 15px rgba(160, 82, 45, 0.08)';
                    e.currentTarget.style.background = `
                      linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 248, 240, 0.9) 100%),
                      url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30"><circle cx="15" cy="15" r="0.5" fill="%23D2B48C" opacity="0.08"/><circle cx="5" cy="25" r="0.3" fill="%238B4513" opacity="0.04"/><circle cx="25" cy="5" r="0.3" fill="%23A0522D" opacity="0.04"/></svg>')
                    `;
                  }}
                >
                  {/* Bestseller Badge */}
                  {coffee.bestseller && (
                    <div style={{
                      position: 'absolute',
                      top: '1rem',
                      left: '1rem',
                      background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                      color: 'white',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '1rem',
                      fontSize: '0.75rem',
                      fontWeight: 'bold',
                      zIndex: 10,
                      animation: 'pulse 2s infinite'
                    }}>
                      ⭐ BESTSELLER
                    </div>
                  )}

                  {/* Coffee Image */}
                  <div style={{
                    textAlign: 'center',
                    marginBottom: '1.5rem'
                  }}>
                    <div style={{
                      width: '120px',
                      height: '120px',
                      borderRadius: '50%',
                      margin: '0 auto',
                      boxShadow: '0 10px 25px rgba(249, 115, 22, 0.2)',
                      transition: 'all 0.3s ease',
                      overflow: 'hidden',
                      background: 'linear-gradient(135deg, #fef3e2, #fed7aa)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <img
                        src={coffee.image}
                        alt={coffee.name}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          borderRadius: '50%',
                          transition: 'transform 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = 'scale(1.1)';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = 'scale(1)';
                        }}
                        onError={(e) => {
                          // Fallback to emoji if image fails to load
                          e.target.style.display = 'none';
                          e.target.parentElement.innerHTML = `
                            <div style="
                              width: 100%;
                              height: 100%;
                              display: flex;
                              align-items: center;
                              justify-content: center;
                              font-size: 4rem;
                              background: linear-gradient(135deg, #fef3e2, #fed7aa);
                              border-radius: 50%;
                            ">☕</div>
                          `;
                        }}
                      />
                    </div>
                  </div>

                  {/* Coffee Info */}
                  <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                    <h3 style={{
                      fontSize: '1.5rem',
                      fontWeight: 'bold',
                      color: '#374151',
                      marginBottom: '0.5rem'
                    }}>
                      {coffee.name}
                    </h3>

                    <p style={{
                      color: '#6b7280',
                      fontSize: '0.875rem',
                      lineHeight: '1.5',
                      marginBottom: '1rem'
                    }}>
                      {coffee.description}
                    </p>

                    {/* Rating and Details */}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'center',
                      gap: '1rem',
                      marginBottom: '1rem',
                      flexWrap: 'wrap'
                    }}>
                      <div style={{
                        background: '#f0fdf4',
                        color: '#166534',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '1rem',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem'
                      }}>
                        ⭐ {coffee.rating}
                      </div>

                      <div style={{
                        background: '#eff6ff',
                        color: '#1d4ed8',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '1rem',
                        fontSize: '0.75rem',
                        fontWeight: '600'
                      }}>
                        🕒 {coffee.prepTime}
                      </div>

                      <div style={{
                        background: '#fef3e2',
                        color: '#ea580c',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '1rem',
                        fontSize: '0.75rem',
                        fontWeight: '600'
                      }}>
                        🔥 {coffee.calories} cal
                      </div>
                    </div>

                    {/* Price */}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '1.5rem'
                    }}>
                      <span style={{
                        fontSize: '2rem',
                        fontWeight: 'bold',
                        color: '#f97316'
                      }}>
                        ₹{currentPrice}
                      </span>
                      {originalPrice && (
                        <>
                          <span style={{
                            fontSize: '1.25rem',
                            color: '#9ca3af',
                            textDecoration: 'line-through'
                          }}>
                            ₹{originalPrice}
                          </span>
                          <span style={{
                            background: '#dcfce7',
                            color: '#166534',
                            padding: '0.25rem 0.5rem',
                            borderRadius: '0.5rem',
                            fontSize: '0.75rem',
                            fontWeight: 'bold'
                          }}>
                            {Math.round(((originalPrice - currentPrice) / originalPrice) * 100)}% OFF
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <div style={{ textAlign: 'center' }}>
                    {cartItem ? (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '1rem',
                        background: 'linear-gradient(135deg, #10b981, #059669)',
                        borderRadius: '1rem',
                        padding: '0.75rem',
                        color: 'white'
                      }}>
                        <button
                          onClick={() => updateQuantity(coffee.id, selectedService, -1)}
                          style={{
                            background: 'rgba(255, 255, 255, 0.2)',
                            border: 'none',
                            borderRadius: '0.5rem',
                            width: '2.5rem',
                            height: '2.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontSize: '1.25rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                          }}
                          onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.3)'}
                          onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
                        >
                          −
                        </button>

                        <div style={{
                          fontSize: '1.25rem',
                          fontWeight: 'bold',
                          minWidth: '3rem',
                          textAlign: 'center'
                        }}>
                          {cartItem.quantity}
                        </div>

                        <button
                          onClick={() => addToCart(coffee, selectedService)}
                          style={{
                            background: 'rgba(255, 255, 255, 0.2)',
                            border: 'none',
                            borderRadius: '0.5rem',
                            width: '2.5rem',
                            height: '2.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontSize: '1.25rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                          }}
                          onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.3)'}
                          onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          addToCart(coffee, selectedService);
                          showMessage(`${coffee.name} added to cart! 🎉`, 'success');
                        }}
                        style={{
                          background: 'linear-gradient(135deg, #8b4513, #d2691e, #cd853f)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '1.5rem',
                          padding: '1.25rem 2.5rem',
                          fontSize: '1.125rem',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                          transition: 'all 0.4s ease',
                          width: '100%',
                          boxShadow: '0 10px 25px rgba(139, 69, 19, 0.4)',
                          position: 'relative',
                          overflow: 'hidden'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.transform = 'translateY(-3px) scale(1.05)';
                          e.target.style.boxShadow = '0 15px 35px rgba(139, 69, 19, 0.5)';
                          e.target.style.animation = 'glow 1s ease-in-out infinite alternate';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.transform = 'translateY(0) scale(1)';
                          e.target.style.boxShadow = '0 10px 25px rgba(139, 69, 19, 0.4)';
                          e.target.style.animation = 'none';
                        }}
                      >
                        🛒 Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cart View */}
        {currentView === 'cart' && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '2rem',
              padding: '2rem',
              maxWidth: '600px',
              width: '100%',
              maxHeight: '80vh',
              overflowY: 'auto',
              position: 'relative'
            }}>
              {/* Close Button */}
              <button
                onClick={() => setCurrentView('menu')}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  background: '#f3f4f6',
                  border: 'none',
                  borderRadius: '50%',
                  width: '2.5rem',
                  height: '2.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  fontSize: '1.25rem',
                  color: '#6b7280'
                }}
              >
                ✕
              </button>

              <h2 style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                textAlign: 'center',
                marginBottom: '2rem',
                background: 'linear-gradient(135deg, #ea580c, #d97706)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Your Order 🛒
              </h2>

              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                  <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛒</div>
                  <h3 style={{ fontSize: '1.5rem', color: '#6b7280', marginBottom: '1rem' }}>
                    Your cart is empty
                  </h3>
                  <p style={{ color: '#9ca3af', marginBottom: '2rem' }}>
                    Add some delicious coffee to get started!
                  </p>
                  <button
                    onClick={() => setCurrentView('menu')}
                    style={{
                      background: 'linear-gradient(135deg, #f97316, #f59e0b)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '1rem',
                      padding: '1rem 2rem',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <>
                  {/* Cart Items */}
                  <div style={{ marginBottom: '2rem' }}>
                    {cart.map((item) => (
                      <div
                        key={`${item.id}-${item.serviceType}`}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '1rem',
                          padding: '1rem',
                          background: '#f9fafb',
                          borderRadius: '1rem',
                          marginBottom: '1rem'
                        }}
                      >
                        <div style={{
                          width: '60px',
                          height: '60px',
                          borderRadius: '1rem',
                          overflow: 'hidden',
                          background: 'linear-gradient(135deg, #fef3e2, #fed7aa)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <img
                            src={item.image}
                            alt={item.name}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              borderRadius: '1rem'
                            }}
                            onError={(e) => {
                              // Fallback to emoji if image fails to load
                              e.target.style.display = 'none';
                              e.target.parentElement.innerHTML = `
                                <div style="
                                  width: 100%;
                                  height: 100%;
                                  display: flex;
                                  align-items: center;
                                  justify-content: center;
                                  font-size: 2rem;
                                  background: linear-gradient(135deg, #fef3e2, #fed7aa);
                                  border-radius: 1rem;
                                ">☕</div>
                              `;
                            }}
                          />
                        </div>

                        <div style={{ flex: 1 }}>
                          <h4 style={{
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            color: '#374151',
                            marginBottom: '0.25rem'
                          }}>
                            {item.name}
                          </h4>
                          <p style={{
                            fontSize: '0.875rem',
                            color: '#6b7280',
                            marginBottom: '0.25rem'
                          }}>
                            {serviceOptions.find(s => s.id === item.serviceType)?.name}
                            {item.tableNumber && ` - Table ${item.tableNumber}`}
                          </p>
                          <p style={{
                            fontSize: '0.875rem',
                            color: '#f97316',
                            fontWeight: 'bold'
                          }}>
                            ₹{item.selectedPrice} each
                          </p>
                        </div>

                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem'
                        }}>
                          <button
                            onClick={() => updateQuantity(item.id, item.serviceType, -1)}
                            style={{
                              background: '#f3f4f6',
                              border: 'none',
                              borderRadius: '0.5rem',
                              width: '2rem',
                              height: '2rem',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer'
                            }}
                          >
                            −
                          </button>

                          <span style={{
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            minWidth: '2rem',
                            textAlign: 'center'
                          }}>
                            {item.quantity}
                          </span>

                          <button
                            onClick={() => addToCart(item, item.serviceType)}
                            style={{
                              background: '#f97316',
                              color: 'white',
                              border: 'none',
                              borderRadius: '0.5rem',
                              width: '2rem',
                              height: '2rem',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer'
                            }}
                          >
                            +
                          </button>
                        </div>

                        <div style={{
                          fontSize: '1.125rem',
                          fontWeight: 'bold',
                          color: '#374151',
                          minWidth: '4rem',
                          textAlign: 'right'
                        }}>
                          ₹{item.selectedPrice * item.quantity}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Summary */}
                  <div style={{
                    background: '#f9fafb',
                    borderRadius: '1rem',
                    padding: '1.5rem',
                    marginBottom: '2rem'
                  }}>
                    <h3 style={{
                      fontSize: '1.25rem',
                      fontWeight: 'bold',
                      marginBottom: '1rem',
                      color: '#374151'
                    }}>
                      Order Summary
                    </h3>

                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '0.5rem'
                    }}>
                      <span>Subtotal:</span>
                      <span>₹{getTotalPrice()}</span>
                    </div>

                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '0.5rem'
                    }}>
                      <span>Service Charge:</span>
                      <span>₹{selectedService === 'dine-in' ? 20 : 0}</span>
                    </div>

                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '1rem'
                    }}>
                      <span>Taxes (GST):</span>
                      <span>₹{Math.round(getTotalPrice() * 0.05)}</span>
                    </div>

                    {selectedTable && (
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: '1rem',
                        padding: '0.5rem',
                        background: '#f0fdf4',
                        borderRadius: '0.5rem',
                        fontSize: '0.875rem',
                        color: '#166534'
                      }}>
                        <span>🪑 Table:</span>
                        <span>{selectedTable.name} ({selectedTable.location})</span>
                      </div>
                    )}

                    <hr style={{ margin: '1rem 0', border: 'none', borderTop: '2px solid #e5e7eb' }} />

                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '1.25rem',
                      fontWeight: 'bold',
                      color: '#374151'
                    }}>
                      <span>Total:</span>
                      <span style={{ color: '#f97316' }}>
                        ₹{getTotalPrice() + (selectedService === 'dine-in' ? 20 : 0) + Math.round(getTotalPrice() * 0.05)}
                      </span>
                    </div>
                  </div>

                  {/* Cart Action Buttons */}
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    {/* Cancel Button */}
                    <button
                      onClick={() => {
                        if (window.confirm('Are you sure you want to clear your cart?')) {
                          setCart([]);
                          setCurrentView('menu');
                          showMessage('Cart cleared! 🗑️', 'info');
                        }
                      }}
                      style={{
                        background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '1rem',
                        padding: '1rem 1.5rem',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        flex: '1',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 6px 20px rgba(239, 68, 68, 0.3)'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px) scale(1.02)';
                        e.target.style.boxShadow = '0 8px 25px rgba(239, 68, 68, 0.4)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0) scale(1)';
                        e.target.style.boxShadow = '0 6px 20px rgba(239, 68, 68, 0.3)';
                      }}
                    >
                      ❌ Cancel
                    </button>

                    {/* Proceed to Payment Button */}
                    <button
                      onClick={() => {
                        // Prepare order data for payment selection
                        const orderData = {
                          user: user,
                          cart: cart,
                          serviceType: selectedService,
                          tableNumber: selectedTable?.id || null,
                          total: getTotalPrice() + (selectedService === 'dine-in' ? 20 : 0) + Math.round(getTotalPrice() * 0.05),
                          deliveryAddress: selectedService === 'dine-in' ? `Table ${selectedTable?.id}` : 'Takeaway'
                        };

                        setCurrentOrderData(orderData);
                        setShowPaymentOptions(true);
                      }}
                      style={{
                        background: 'linear-gradient(135deg, #10b981, #059669, #34d399)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '1rem',
                        padding: '1rem 1.5rem',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        flex: '2',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 6px 20px rgba(16, 185, 129, 0.3)',
                        position: 'relative',
                        overflow: 'hidden'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'translateY(-2px) scale(1.02)';
                        e.target.style.boxShadow = '0 10px 30px rgba(16, 185, 129, 0.4)';
                        e.target.style.animation = 'glow 1s ease-in-out infinite alternate';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'translateY(0) scale(1)';
                        e.target.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.3)';
                        e.target.style.animation = 'none';
                      }}
                    >
                      💳 Choose Payment Method
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Payment Options Modal */}
        {showPaymentOptions && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '2rem',
              padding: '2rem',
              maxWidth: '500px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)'
            }}>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                marginBottom: '1.5rem',
                textAlign: 'center',
                color: '#374151'
              }}>
                💳 Choose Payment Method
              </h2>

              {/* Order Summary */}
              <div style={{
                background: '#f9fafb',
                borderRadius: '1rem',
                padding: '1rem',
                marginBottom: '1.5rem'
              }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Order Summary</h3>
                <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                  <div>Items: {currentOrderData?.cart?.length || 0}</div>
                  <div>Service: {currentOrderData?.serviceType === 'dine-in' ? 'Dine In' : 'Takeaway'}</div>
                  <div style={{ fontWeight: 'bold', color: '#f97316', fontSize: '1rem', marginTop: '0.5rem' }}>
                    Total: ₹{currentOrderData?.total || 0}
                  </div>
                </div>
              </div>

              {/* Payment Method Options */}
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem'
                }}>
                  {/* Pay at Counter Option */}
                  <div
                    onClick={() => setSelectedPaymentMethod('counter')}
                    style={{
                      border: selectedPaymentMethod === 'counter' ? '2px solid #f97316' : '2px solid #e5e7eb',
                      borderRadius: '1rem',
                      padding: '1rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      background: selectedPaymentMethod === 'counter' ? '#fff7ed' : 'white'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        border: '2px solid #f97316',
                        background: selectedPaymentMethod === 'counter' ? '#f97316' : 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {selectedPaymentMethod === 'counter' && (
                          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'white' }} />
                        )}
                      </div>
                      <div>
                        <div style={{ fontWeight: 'bold', fontSize: '1rem' }}>🏪 Pay at Counter</div>
                        <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Pay when you collect your order</div>
                      </div>
                    </div>
                  </div>

                  {/* Pay with QR Code Option */}
                  <div
                    onClick={() => setSelectedPaymentMethod('qr')}
                    style={{
                      border: selectedPaymentMethod === 'qr' ? '2px solid #f97316' : '2px solid #e5e7eb',
                      borderRadius: '1rem',
                      padding: '1rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      background: selectedPaymentMethod === 'qr' ? '#fff7ed' : 'white'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        border: '2px solid #f97316',
                        background: selectedPaymentMethod === 'qr' ? '#f97316' : 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {selectedPaymentMethod === 'qr' && (
                          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'white' }} />
                        )}
                      </div>
                      <div>
                        <div style={{ fontWeight: 'bold', fontSize: '1rem' }}>📱 Pay with UPI</div>
                        <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>Scan QR code to pay online</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* QR Code Display */}
              {selectedPaymentMethod === 'qr' && qrCode && (
                <div style={{
                  textAlign: 'center',
                  marginBottom: '1.5rem',
                  padding: '1rem',
                  background: '#f9fafb',
                  borderRadius: '1rem'
                }}>
                  <h4 style={{ marginBottom: '1rem', fontSize: '1rem', fontWeight: 'bold' }}>Scan to Pay</h4>
                  <img
                    src={`data:image/png;base64,${qrCode}`}
                    alt="Payment QR Code"
                    style={{
                      maxWidth: '200px',
                      width: '100%',
                      height: 'auto',
                      border: '2px solid #e5e7eb',
                      borderRadius: '0.5rem'
                    }}
                  />
                  <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.5rem' }}>
                    Scan this QR code with your payment app
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  onClick={() => {
                    setShowPaymentOptions(false);
                    setQrCode(null);
                    setSelectedPaymentMethod('counter');
                  }}
                  style={{
                    background: 'linear-gradient(135deg, #6b7280, #4b5563)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '1rem',
                    padding: '1rem 1.5rem',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    flex: '1',
                    transition: 'all 0.3s ease'
                  }}
                >
                  ← Back
                </button>

                <button
                  onClick={async () => {
                    if (selectedPaymentMethod === 'qr' && !qrCode) {
                      // Generate QR code first
                      try {
                        const response = await fetch(`${API_URL}/generate-qr`, {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({
                            order_id: 'TEMP-' + Date.now(),
                            total_amount: currentOrderData?.total || 0
                          })
                        });

                        const result = await response.json();
                        if (result.success) {
                          setQrCode(result.qr_code);
                          return; // Don't place order yet, show QR code first
                        }
                      } catch (error) {
                        showMessage('Failed to generate QR code', 'error');
                        return;
                      }
                    }

                    // Place the order
                    try {
                      const orderDataWithPayment = {
                        ...currentOrderData,
                        paymentMethod: selectedPaymentMethod
                      };

                      const response = await fetch(`${API_URL}/order`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(orderDataWithPayment)
                      });

                      const result = await response.json();

                      if (result.success) {
                        showMessage(`Order placed successfully! 🎉 Order ID: ${result.order_id}`, 'success');
                        setCart([]);
                        setShowPaymentOptions(false);
                        setQrCode(null);
                        setSelectedPaymentMethod('counter');
                        setCurrentView('status');
                        fetchActiveOrders();
                      } else {
                        showMessage(result.message || 'Failed to place order', 'error');
                      }
                    } catch (error) {
                      showMessage('Error placing order. Please try again.', 'error');
                    }
                  }}
                  style={{
                    background: selectedPaymentMethod === 'qr' && !qrCode
                      ? 'linear-gradient(135deg, #3b82f6, #2563eb)'
                      : 'linear-gradient(135deg, #10b981, #059669)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '1rem',
                    padding: '1rem 1.5rem',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    flex: '2',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {selectedPaymentMethod === 'qr' && !qrCode
                    ? '📱 QR Code'
                    : '🎉 Place Order'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Order Status View */}
        {currentView === 'status' && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '2rem',
              padding: '2rem',
              maxWidth: '600px',
              width: '100%',
              maxHeight: '80vh',
              overflowY: 'auto',
              position: 'relative'
            }}>
              {/* Close Button */}
              <button
                onClick={() => setCurrentView('menu')}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  background: '#f3f4f6',
                  border: 'none',
                  borderRadius: '50%',
                  width: '2.5rem',
                  height: '2.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  fontSize: '1.25rem',
                  color: '#6b7280'
                }}
              >
                ✕
              </button>

              <h2 style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                textAlign: 'center',
                marginBottom: '1rem',
                background: 'linear-gradient(135deg, #ea580c, #d97706)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Order Status 📋
              </h2>

              <p style={{
                textAlign: 'center',
                color: '#6b7280',
                marginBottom: '2rem',
                fontSize: '1.125rem'
              }}>
                Track your coffee preparation
              </p>

              {loadingStatus ? (
                <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⏳</div>
                  <p style={{ color: '#6b7280' }}>Loading order status...</p>
                </div>
              ) : activeOrders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                  <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>☕</div>
                  <h3 style={{ fontSize: '1.5rem', color: '#6b7280', marginBottom: '1rem' }}>
                    No active orders
                  </h3>
                  <p style={{ color: '#9ca3af', marginBottom: '2rem' }}>
                    Place an order to track its status here!
                  </p>
                  <button
                    onClick={() => setCurrentView('menu')}
                    style={{
                      background: 'linear-gradient(135deg, #f97316, #f59e0b)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '1rem',
                      padding: '1rem 2rem',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <div style={{ marginBottom: '2rem' }}>
                  {activeOrders.map((order, index) => (
                    <div
                      key={index}
                      style={{
                        background: '#f9fafb',
                        borderRadius: '1rem',
                        padding: '1.5rem',
                        marginBottom: '1rem',
                        border: '2px solid #e5e7eb'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h4 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#374151' }}>
                          Order #{order.id}
                        </h4>
                        <div style={{
                          background:
                            order.status === 'ready' ? '#dcfce7' :
                            order.status === 'preparing' ? '#fef3c7' :
                            order.status === 'completed' ? '#dcfce7' :
                            order.status === 'received' ? '#e0e7ff' :
                            order.status === 'cancelled' ? '#fef2f2' :
                            '#f3f4f6',
                          color:
                            order.status === 'ready' ? '#166534' :
                            order.status === 'preparing' ? '#92400e' :
                            order.status === 'completed' ? '#166534' :
                            order.status === 'received' ? '#3730a3' :
                            order.status === 'cancelled' ? '#dc2626' :
                            '#6b7280',
                          padding: '0.5rem 1rem',
                          borderRadius: '1rem',
                          fontSize: '0.875rem',
                          fontWeight: 'bold'
                        }}>
                          {order.status === 'ready' ? '✅ Ready' :
                           order.status === 'preparing' ? '👨‍🍳 Preparing' :
                           order.status === 'completed' ? '🎉 Completed' :
                           order.status === 'received' ? '📦 Received' :
                           order.status === 'cancelled' ? '❌ Cancelled' :
                           '⏳ Pending'}
                        </div>
                      </div>

                      <div style={{ marginBottom: '1rem' }}>
                        {order.order_id && (
                          <p style={{ color: '#3b82f6', fontSize: '0.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                            🆔 Order ID: {order.order_id}
                          </p>
                        )}
                        <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                          📅 {order.order_date}
                        </p>
                        <p style={{ color: '#374151', fontWeight: '500', marginBottom: '0.5rem' }}>
                          🛒 {order.items}
                        </p>
                        {order.table_number && (
                          <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                            🪑 Table {order.table_number}
                          </p>
                        )}
                        <p style={{ color: '#f97316', fontWeight: 'bold', fontSize: '1.125rem' }}>
                          💰 ₹{order.total}
                        </p>
                        {order.payment_method && (
                          <p style={{ color: '#6b7280', fontSize: '0.875rem', marginTop: '0.5rem' }}>
                            💳 Payment: {order.payment_method === 'counter' ? 'Pay at Counter' : 'QR Code Payment'}
                          </p>
                        )}
                      </div>

                      <div style={{
                        background: order.status === 'ready' ? '#dcfce7' : '#eff6ff',
                        border: `2px solid ${order.status === 'ready' ? '#bbf7d0' : '#bfdbfe'}`,
                        borderRadius: '0.75rem',
                        padding: '1rem',
                        textAlign: 'center',
                        marginBottom: '1rem'
                      }}>
                        <p style={{
                          color: order.status === 'ready' ? '#166534' : '#2563eb',
                          fontWeight: 'bold',
                          fontSize: '1rem',
                          marginBottom: '1rem'
                        }}>
                          ⏱️ {order.estimated_time}
                        </p>

                        {/* Order Action Buttons */}
                        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                          {order.status === 'ready' && (
                            <button
                              onClick={() => updateOrderStatus(order.id, 'completed')}
                              style={{
                                background: 'linear-gradient(135deg, #10b981, #059669)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '0.75rem',
                                padding: '0.75rem 1.5rem',
                                fontSize: '0.875rem',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)'
                              }}
                              onMouseEnter={(e) => {
                                e.target.style.transform = 'scale(1.05)';
                                e.target.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.4)';
                              }}
                              onMouseLeave={(e) => {
                                e.target.style.transform = 'scale(1)';
                                e.target.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.3)';
                              }}
                            >
                              ✅ Order Received
                            </button>
                          )}

                          {order.status === 'completed' && (
                            <button
                              onClick={() => updateOrderStatus(order.id, 'received')}
                              style={{
                                background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '0.75rem',
                                padding: '0.75rem 1.5rem',
                                fontSize: '0.875rem',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)'
                              }}
                              onMouseEnter={(e) => {
                                e.target.style.transform = 'scale(1.05)';
                                e.target.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.4)';
                              }}
                              onMouseLeave={(e) => {
                                e.target.style.transform = 'scale(1)';
                                e.target.style.boxShadow = '0 4px 15px rgba(59, 130, 246, 0.3)';
                              }}
                            >
                              📦 Received
                            </button>
                          )}

                          {(order.status === 'pending' || order.status === 'preparing') && (
                            <button
                              onClick={() => {
                                if (window.confirm('Are you sure you want to cancel this order?')) {
                                  updateOrderStatus(order.id, 'cancelled');
                                }
                              }}
                              style={{
                                background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '0.75rem',
                                padding: '0.75rem 1.5rem',
                                fontSize: '0.875rem',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                boxShadow: '0 4px 15px rgba(239, 68, 68, 0.3)'
                              }}
                              onMouseEnter={(e) => {
                                e.target.style.transform = 'scale(1.05)';
                                e.target.style.boxShadow = '0 6px 20px rgba(239, 68, 68, 0.4)';
                              }}
                              onMouseLeave={(e) => {
                                e.target.style.transform = 'scale(1)';
                                e.target.style.boxShadow = '0 4px 15px rgba(239, 68, 68, 0.3)';
                              }}
                            >
                              ❌ Cancel Order
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  onClick={() => {
                    fetchActiveOrders();
                    showMessage('Status refreshed! 🔄', 'info');
                  }}
                  style={{
                    flex: 1,
                    background: '#f3f4f6',
                    color: '#374151',
                    border: 'none',
                    borderRadius: '1rem',
                    padding: '1rem',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  🔄 Refresh Status
                </button>
                <button
                  onClick={() => setCurrentView('history')}
                  style={{
                    flex: 1,
                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '1rem',
                    padding: '1rem',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  📋 View History
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Table Selection Modal */}
        {showTableSelection && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '2rem',
              padding: '2rem',
              maxWidth: '800px',
              width: '100%',
              maxHeight: '80vh',
              overflowY: 'auto',
              position: 'relative'
            }}>
              {/* Close Button */}
              <button
                onClick={() => setShowTableSelection(false)}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  background: '#f3f4f6',
                  border: 'none',
                  borderRadius: '50%',
                  width: '2.5rem',
                  height: '2.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  fontSize: '1.25rem',
                  color: '#6b7280'
                }}
              >
                ✕
              </button>

              <h2 style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                textAlign: 'center',
                marginBottom: '1rem',
                background: 'linear-gradient(135deg, #ea580c, #d97706)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Choose Your Table 🪑
              </h2>

              <p style={{
                textAlign: 'center',
                color: '#6b7280',
                marginBottom: '2rem',
                fontSize: '1.125rem'
              }}>
                Select an available table for your dine-in experience
              </p>

              {/* Table Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1rem',
                marginBottom: '2rem'
              }}>
                {tableOptions.map((table) => (
                  <div
                    key={table.id}
                    onClick={() => {
                      if (table.available) {
                        setSelectedTable(table);
                        setShowTableSelection(false);
                        showMessage(`Table ${table.id} selected! 🎉`, 'success');
                      }
                    }}
                    style={{
                      background: table.available
                        ? (selectedTable?.id === table.id ? 'linear-gradient(135deg, #10b981, #059669)' : 'white')
                        : '#f3f4f6',
                      border: table.available
                        ? (selectedTable?.id === table.id ? '3px solid #10b981' : '2px solid #e5e7eb')
                        : '2px solid #d1d5db',
                      borderRadius: '1rem',
                      padding: '1.5rem',
                      cursor: table.available ? 'pointer' : 'not-allowed',
                      transition: 'all 0.3s ease',
                      opacity: table.available ? 1 : 0.6,
                      color: selectedTable?.id === table.id ? 'white' : '#374151'
                    }}
                    onMouseEnter={(e) => {
                      if (table.available && selectedTable?.id !== table.id) {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.1)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (table.available && selectedTable?.id !== table.id) {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }
                    }}
                  >
                    <div style={{ textAlign: 'center' }}>
                      <div style={{
                        fontSize: '2rem',
                        marginBottom: '0.5rem'
                      }}>
                        {table.available ? '🪑' : '🚫'}
                      </div>

                      <h3 style={{
                        fontSize: '1.25rem',
                        fontWeight: 'bold',
                        marginBottom: '0.5rem'
                      }}>
                        {table.name}
                      </h3>

                      <div style={{
                        fontSize: '0.875rem',
                        marginBottom: '0.5rem',
                        opacity: 0.8
                      }}>
                        👥 {table.seats} seats
                      </div>

                      <div style={{
                        fontSize: '0.875rem',
                        marginBottom: '1rem',
                        opacity: 0.8
                      }}>
                        📍 {table.location}
                      </div>

                      <div style={{
                        fontSize: '0.75rem',
                        fontWeight: 'bold',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '1rem',
                        background: table.available
                          ? (selectedTable?.id === table.id ? 'rgba(255, 255, 255, 0.2)' : '#dcfce7')
                          : '#fef2f2',
                        color: table.available
                          ? (selectedTable?.id === table.id ? 'white' : '#166534')
                          : '#dc2626',
                        display: 'inline-block'
                      }}>
                        {table.available ? 'Available' : 'Occupied'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {selectedTable && (
                <div style={{
                  background: '#f0fdf4',
                  border: '2px solid #bbf7d0',
                  borderRadius: '1rem',
                  padding: '1rem',
                  textAlign: 'center'
                }}>
                  <p style={{
                    color: '#166534',
                    fontWeight: 'bold',
                    margin: 0
                  }}>
                    ✅ {selectedTable.name} selected - {selectedTable.location} ({selectedTable.seats} seats)
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Order History View */}
        {currentView === 'history' && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
          }}>
            <div style={{
              background: 'white',
              borderRadius: '2rem',
              padding: '2rem',
              maxWidth: '700px',
              width: '100%',
              maxHeight: '80vh',
              overflowY: 'auto',
              position: 'relative'
            }}>
              {/* Close Button */}
              <button
                onClick={() => setCurrentView('menu')}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  background: '#f3f4f6',
                  border: 'none',
                  borderRadius: '50%',
                  width: '2.5rem',
                  height: '2.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  fontSize: '1.25rem',
                  color: '#6b7280'
                }}
              >
                ✕
              </button>

              <h2 style={{
                fontSize: '2rem',
                fontWeight: 'bold',
                textAlign: 'center',
                marginBottom: '1rem',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Order History 📋
              </h2>

              <p style={{
                textAlign: 'center',
                color: '#6b7280',
                marginBottom: '2rem',
                fontSize: '1.125rem'
              }}>
                Your past coffee orders
              </p>

              {loadingHistory ? (
                <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⏳</div>
                  <p style={{ color: '#6b7280' }}>Loading order history...</p>
                </div>
              ) : orderHistory.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                  <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📋</div>
                  <h3 style={{ fontSize: '1.5rem', color: '#6b7280', marginBottom: '1rem' }}>
                    No order history
                  </h3>
                  <p style={{ color: '#9ca3af', marginBottom: '2rem' }}>
                    Your past orders will appear here once you place your first order!
                  </p>
                  <button
                    onClick={() => setCurrentView('menu')}
                    style={{
                      background: 'linear-gradient(135deg, #f97316, #f59e0b)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '1rem',
                      padding: '1rem 2rem',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    Start Ordering
                  </button>
                </div>
              ) : (
                <div style={{ marginBottom: '2rem' }}>
                  {orderHistory.map((order, index) => (
                    <div
                      key={index}
                      style={{
                        background: '#f9fafb',
                        borderRadius: '1rem',
                        padding: '1.5rem',
                        marginBottom: '1rem',
                        border: '2px solid #e5e7eb',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h4 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#374151' }}>
                          Order #{order.id}
                        </h4>
                        <div style={{
                          background:
                            order.status === 'completed' ? '#dcfce7' :
                            order.status === 'received' ? '#e0e7ff' :
                            order.status === 'cancelled' ? '#fef2f2' :
                            order.status === 'ready' ? '#fef3c7' :
                            order.status === 'preparing' ? '#eff6ff' :
                            order.status === 'pending' ? '#f3f4f6' : '#f3f4f6',
                          color:
                            order.status === 'completed' ? '#166534' :
                            order.status === 'received' ? '#3730a3' :
                            order.status === 'cancelled' ? '#dc2626' :
                            order.status === 'ready' ? '#92400e' :
                            order.status === 'preparing' ? '#2563eb' :
                            order.status === 'pending' ? '#6b7280' : '#6b7280',
                          padding: '0.5rem 1rem',
                          borderRadius: '1rem',
                          fontSize: '0.875rem',
                          fontWeight: 'bold',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem'
                        }}>
                          {order.status === 'completed' ? '✅ Completed' :
                           order.status === 'received' ? '📦 Received' :
                           order.status === 'cancelled' ? '❌ Cancelled' :
                           order.status === 'ready' ? '🎉 Ready' :
                           order.status === 'preparing' ? '👨‍🍳 Preparing' :
                           order.status === 'pending' ? '⏳ Pending' :
                           `📋 ${order.status}`}
                        </div>
                      </div>

                      <div style={{ marginBottom: '1rem' }}>
                        {order.order_id && (
                          <p style={{ color: '#3b82f6', fontSize: '0.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                            🆔 Order ID: {order.order_id}
                          </p>
                        )}
                        <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                          📅 {order.order_date}
                        </p>
                        <p style={{ color: '#374151', fontWeight: '500', marginBottom: '0.5rem' }}>
                          🛒 {order.items}
                        </p>
                        {order.table_number && (
                          <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                            🪑 Table {order.table_number} • {order.service_type}
                          </p>
                        )}
                        <p style={{ color: '#f97316', fontWeight: 'bold', fontSize: '1.125rem' }}>
                          💰 ₹{order.total}
                        </p>
                        {order.payment_method && (
                          <p style={{ color: '#6b7280', fontSize: '0.875rem', marginTop: '0.5rem' }}>
                            💳 Payment: {order.payment_method === 'counter' ? 'Pay at Counter' : 'QR Code Payment'}
                          </p>
                        )}
                      </div>

                      <button
                        onClick={() => {
                          // Add items from this order to cart
                          const orderItems = order.items.split(', ');
                          orderItems.forEach(item => {
                            const [quantity, ...nameParts] = item.split('x ');
                            const name = nameParts.join('x ');
                            const coffee = coffeeMenu.find(c => c.name === name.trim());
                            if (coffee) {
                              for (let i = 0; i < parseInt(quantity); i++) {
                                addToCart(coffee);
                              }
                            }
                          });
                          setCurrentView('cart');
                          showMessage('Items added to cart! 🛒', 'success');
                        }}
                        style={{
                          background: 'linear-gradient(135deg, #f97316, #f59e0b)',
                          color: 'white',
                          border: 'none',
                          borderRadius: '0.75rem',
                          padding: '0.75rem 1.5rem',
                          fontSize: '0.875rem',
                          fontWeight: 'bold',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                      >
                        🔄 Reorder
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  onClick={() => {
                    fetchOrderHistory();
                    showMessage('History refreshed! 🔄', 'info');
                  }}
                  style={{
                    flex: 1,
                    background: '#f3f4f6',
                    color: '#374151',
                    border: 'none',
                    borderRadius: '1rem',
                    padding: '1rem',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  🔄 Refresh
                </button>
                <button
                  onClick={() => setCurrentView('status')}
                  style={{
                    flex: 1,
                    background: 'linear-gradient(135deg, #ea580c, #d97706)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '1rem',
                    padding: '1rem',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  📋 Check Status
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Message Display */}
        {message && (
          <div style={{
            position: 'fixed',
            top: '2rem',
            right: '2rem',
            zIndex: 1100,
            ...styles.message,
            ...(messageType === 'success' ? styles.messageSuccess :
               messageType === 'error' ? styles.messageError : styles.messageInfo),
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
            animation: 'fadeIn 0.3s ease-out'
          }}>
            {message}
          </div>
        )}
      </div>
    </>
  );
};

export default CoffeeBookingApp;
