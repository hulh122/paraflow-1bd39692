import { useState, useEffect, useRef } from 'react';

interface ChatMessage {
  id: number;
  type: 'user' | 'ai' | 'thinking';
  content: string;
  filename?: string;
  timestamp?: Date;
}

function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      type: 'user',
      content: '我想设计一个现代风格的登录页面',
      timestamp: new Date()
    },
    {
      id: 2,
      type: 'thinking',
      content: '[思考中] 正在分析您的设计需求，生成现代风格的登录页面...',
      timestamp: new Date()
    },
    {
      id: 3,
      type: 'ai',
      content: '设计文件已生成',
      filename: 'login_page_design.html',
      timestamp: new Date()
    },
    {
      id: 4,
      type: 'ai',
      content: '已成功为您生成现代风格的登录页面设计。页面包含了用户名、密码输入框，以及登录按钮。设计采用了简洁的布局和现代的视觉风格。',
      timestamp: new Date()
    }
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [zoom, setZoom] = useState(100);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const simulateAIResponse = (_userMessage: string) => {
    const thinkingMessage: ChatMessage = {
      id: Date.now(),
      type: 'thinking',
      content: '[思考中] 正在处理您的请求...',
      timestamp: new Date()
    };

    const responses = [
      {
        content: '设计文件已生成',
        filename: 'modern_dashboard.html',
        followUp: '已为您创建现代化仪表板设计。包含数据可视化图表、导航栏和响应式布局。'
      },
      {
        content: '设计文件已生成', 
        filename: 'mobile_app_ui.html',
        followUp: '已生成移动端应用界面设计。采用卡片式布局，优化了触控体验和视觉层次。'
      },
      {
        content: '设计文件已生成',
        filename: 'landing_page.html', 
        followUp: '已创建产品着陆页设计。包含英雄区域、功能介绍和用户评价模块。'
      }
    ];

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    setTimeout(() => {
      setMessages(prev => [...prev, thinkingMessage]);
    }, 500);

    setTimeout(() => {
      const aiFileMessage: ChatMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: randomResponse.content,
        filename: randomResponse.filename,
        timestamp: new Date()
      };

      const aiResponseMessage: ChatMessage = {
        id: Date.now() + 2,
        type: 'ai',
        content: randomResponse.followUp,
        timestamp: new Date()
      };

      setMessages(prev => [
        ...prev.filter(m => m.id !== thinkingMessage.id),
        aiFileMessage,
        aiResponseMessage
      ]);
    }, 2000);
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    simulateAIResponse(inputMessage);
    setInputMessage('');
  };

  const handleZoomIn = () => setZoom(prev => Math.min(200, prev + 25));
  const handleZoomOut = () => setZoom(prev => Math.max(50, prev - 25));
  const handleResetZoom = () => setZoom(100);

  const projectCategories = [
    {
      title: 'Strategy & Research',
      subtitle: '策略与研究',
      icon: 'fa-lightbulb',
      items: [
        { name: 'Product Plan', subtitle: '产品规划', icon: 'fa-file-text' },
        { name: 'Persona', subtitle: '用户画像', icon: 'fa-user' },
        { name: 'User Flow', subtitle: '用户流程', icon: 'fa-project-diagram' },
        { name: 'Analysis', subtitle: '分析报告', icon: 'fa-file' }
      ]
    },
    {
      title: 'Structure',
      subtitle: '结构',
      icon: 'fa-sitemap',
      items: [
        { name: 'Sitemap', subtitle: '网站架构图', icon: 'fa-sitemap' },
        { name: 'Screen Plan', subtitle: '页面规划', icon: 'fa-rectangle-list' }
      ]
    },
    {
      title: 'Design',
      subtitle: '设计',
      icon: 'fa-palette',
      items: [
        { name: 'Homepage', subtitle: '首页设计', icon: 'fa-desktop-alt' },
        { name: 'Mobile', subtitle: '移动端', icon: 'fa-mobile-screen-button' },
        { name: 'Components', subtitle: '组件库', icon: 'fa-th-large' },
        { name: 'Prototype', subtitle: '原型设计', icon: 'fa-palette' }
      ]
    },
    {
      title: 'Brand assets',
      subtitle: '品牌资产',
      icon: 'fa-star',
      items: [
        { name: 'Brand Logo', subtitle: '品牌标识', icon: 'fa-star', span: 2 },
        { name: 'Images', subtitle: '图片素材', icon: 'fa-image' },
        { name: 'Typography', subtitle: '字体素材', icon: 'fa-font' }
      ]
    }
  ];

  return (
    <div className="flex w-full h-screen">
      {/* Left Chat Area */}
      <div className="flex flex-col w-[360px] border-r-2 border-black bg-white">
        {/* Header */}
        <div className="flex justify-between items-center h-14 px-4 bg-gray-100 border-b border-black">
          <div className="flex items-center gap-3">
            <button className="flex justify-center items-center w-6 h-6">
              <i className="fas fa-arrow-left text-sm text-black"></i>
            </button>
            <span className="text-sm font-bold text-black">新的设计项目</span>
          </div>
          <button className="flex justify-center items-center w-6 h-6">
            <i className="fas fa-ellipsis-vertical text-sm text-black"></i>
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-2">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} mb-2`}>
                <div className={`max-w-[280px] p-3 ${
                  message.type === 'user' 
                    ? 'chat-message-user' 
                    : message.type === 'thinking'
                    ? 'border border-dashed border-gray-500 bg-white p-2'
                    : 'chat-message-ai'
                }`}>
                  {message.filename ? (
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <i className="fas fa-file-text text-sm text-black"></i>
                        <span className="text-sm font-bold text-black">{message.filename}</span>
                      </div>
                      <div className="text-xs text-gray-600">{message.content}</div>
                    </div>
                  ) : (
                    <div className={`text-sm ${
                      message.type === 'thinking' 
                        ? 'text-gray-600 italic text-xs' 
                        : 'text-black'
                    }`}>
                      {message.content}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="chat-input-container p-4">
          <div className="flex gap-2">
            <div className="flex-1 border border-black bg-white">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="输入你的设计需求..."
                className="bg-transparent w-full h-10 max-h-[120px] p-3 outline-none text-sm"
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
              />
            </div>
            <button 
              onClick={handleSendMessage}
              className="flex justify-center items-center w-10 h-10 bg-black border border-black"
            >
              <i className="fas fa-paper-plane text-sm text-white"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Right Canvas Area */}
      <div className="flex-1 relative bg-white">
        {/* Canvas Toolbar */}
        <div className="canvas-toolbar absolute top-4 right-4 flex items-center gap-2 p-2 z-10">
          <button className="toolbar-button" onClick={handleZoomOut}>
            <i className="fas fa-minus text-sm"></i>
          </button>
          <button className="text-xs py-1 px-3 text-black hover:bg-gray-100" onClick={handleResetZoom}>
            {zoom}%
          </button>
          <button className="toolbar-button" onClick={handleZoomIn}>
            <i className="fas fa-plus text-sm"></i>
          </button>
        </div>

        {/* Canvas Grid */}
        <div className="canvas-grid w-full h-full p-8" style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top left' }}>
          <div className="grid grid-cols-2 gap-8 w-full h-full">
            {projectCategories.map((category, categoryIndex) => (
              <div 
                key={categoryIndex} 
                className={`project-category-block flex flex-col h-full cursor-pointer transition-all duration-200 ${
                  selectedCategory === categoryIndex ? 'ring-2 ring-black ring-offset-2' : 'hover:bg-gray-50'
                }`}
                onClick={() => setSelectedCategory(selectedCategory === categoryIndex ? null : categoryIndex)}
              >
                {/* Category Title */}
                <div className="project-category-title mb-4 p-3">
                  <div className="flex items-center gap-2">
                    <div className="flex justify-center items-center w-5 h-5">
                      <i className={`fas ${category.icon} text-sm text-black`}></i>
                    </div>
                    <span className="text-sm font-bold text-black">{category.title}</span>
                  </div>
                  <div className="text-xs text-gray-600 mt-1">{category.subtitle}</div>
                </div>

                {/* Category Items */}
                <div className="flex-1 flex justify-center items-center">
                  <div className={`grid gap-3 h-full ${
                    category.title === 'Structure' ? 'grid-cols-1 gap-4' : 
                    category.title === 'Strategy & Research' ? 'grid-cols-2 gap-4' :
                    'grid-cols-2 gap-3'
                  }`}>
                    {category.items.map((item, itemIndex) => (
                      <div 
                        key={itemIndex} 
                        className={`flex flex-col items-center p-3 bg-white border border-gray-500 cursor-pointer hover:bg-gray-50 hover:border-gray-700 transition-all duration-150 ${
                          item.span === 2 ? 'col-span-2 p-4' : ''
                        }`}
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle item click
                        }}
                      >
                        <div className={`flex justify-center items-center mb-2 border border-black ${
                          item.span === 2 
                            ? 'w-10 h-10 mb-2 bg-black' 
                            : category.title === 'Structure'
                            ? 'w-10 h-10 mb-3 bg-gray-100'
                            : 'w-8 h-8 bg-gray-100'
                        }`}>
                          <i className={`fas ${item.icon} ${
                            item.span === 2 
                              ? 'text-lg text-white' 
                              : category.title === 'Structure'
                              ? 'text-lg text-black'
                              : 'text-sm text-black'
                          }`}></i>
                        </div>
                        <span className={`font-bold text-black mb-1 ${
                          category.title === 'Structure' ? 'text-sm' : 'text-xs'
                        }`}>
                          {item.name}
                        </span>
                        <span className={`text-gray-600 ${
                          category.title === 'Structure' ? 'text-xs' : 'text-[10px]'
                        }`}>
                          {item.subtitle}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;