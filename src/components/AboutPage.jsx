import React from 'react';

const AboutPage = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="bg-white shadow-sm px-4 py-4 flex items-center">
        <button
          className="mr-3 text-gray-600 hover:text-gray-800"
          onClick={onBack}
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        <h1 className="text-xl font-semibold text-gray-900">关于我们</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <h2 className="text-base font-medium text-gray-900 mb-3">好游 · 旅行助手</h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            好游致力于为你提供轻量、好用的旅行规划与分享体验，你可以在这里记录旅途、发布游记、收藏喜欢的路线，并和好友分享出行灵感。
          </p>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            当前版本仍在持续迭代中，我们会逐步完善更多功能，包括更智能的行程规划、更丰富的社区互动以及更完整的活动玩法。
          </p>
          <p className="text-sm text-gray-500 leading-relaxed">
            如果你在使用过程中有任何问题或建议，欢迎前往“帮助与反馈”告诉我们，我们会认真阅读每一条反馈。
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
