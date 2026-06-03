'use client';

import { Send } from 'lucide-react';
import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    purpose: '',
    message: '',
    accepted: false,
  });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setFormData({
      name: '',
      phone: '',
      email: '',
      purpose: '',
      message: '',
      accepted: false,
    });
  };

  return (
    <section className="h-full rounded-md border border-[#ededed] bg-white p-6 shadow-[0_6px_18px_rgba(0,0,0,0.05)]">
      <h2 className="text-[18px] font-black uppercase text-[#151515]">Gửi yêu cầu liên hệ</h2>
      <div className="mt-2 h-0.5 w-16 bg-[#c9972d]" />
      <p className="mt-4 text-[13px] leading-6 text-[#555]">
        Vui lòng điền thông tin, chúng tôi sẽ liên hệ lại với bạn trong thời gian sớm nhất.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <label className="block">
          <span className="text-[12px] font-medium text-[#555]">Họ và tên *</span>
          <input
            required
            value={formData.name}
            onChange={(event) => setFormData({ ...formData, name: event.target.value })}
            placeholder="Nhập họ và tên"
            className="mt-1 h-10 w-full rounded border border-[#e7e7e7] px-3 text-[13px] outline-none focus:border-[#c9972d]"
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="text-[12px] font-medium text-[#555]">Số điện thoại *</span>
            <input
              required
              value={formData.phone}
              onChange={(event) => setFormData({ ...formData, phone: event.target.value })}
              placeholder="Nhập số điện thoại"
              className="mt-1 h-10 w-full rounded border border-[#e7e7e7] px-3 text-[13px] outline-none focus:border-[#c9972d]"
            />
          </label>
          <label className="block">
            <span className="text-[12px] font-medium text-[#555]">Email</span>
            <input
              type="email"
              value={formData.email}
              onChange={(event) => setFormData({ ...formData, email: event.target.value })}
              placeholder="Nhập email"
              className="mt-1 h-10 w-full rounded border border-[#e7e7e7] px-3 text-[13px] outline-none focus:border-[#c9972d]"
            />
          </label>
        </div>

        <label className="block">
          <span className="text-[12px] font-medium text-[#555]">Nội dung quan tâm *</span>
          <select
            required
            value={formData.purpose}
            onChange={(event) => setFormData({ ...formData, purpose: event.target.value })}
            className="mt-1 h-10 w-full rounded border border-[#e7e7e7] bg-white px-3 text-[13px] text-[#555] outline-none focus:border-[#c9972d]"
          >
            <option value="">Chọn nội dung</option>
            <option value="project">Thông tin dự án</option>
            <option value="planning">Quy hoạch</option>
            <option value="investment">Tư vấn đầu tư</option>
            <option value="other">Khác</option>
          </select>
        </label>

        <label className="block">
          <span className="text-[12px] font-medium text-[#555]">Nội dung tin nhắn *</span>
          <textarea
            required
            rows={4}
            value={formData.message}
            onChange={(event) => setFormData({ ...formData, message: event.target.value })}
            placeholder="Nhập nội dung tin nhắn"
            className="mt-1 w-full resize-none rounded border border-[#e7e7e7] px-3 py-2 text-[13px] outline-none focus:border-[#c9972d]"
          />
        </label>

        <label className="flex items-center gap-2 text-[13px] text-[#555]">
          <input
            type="checkbox"
            checked={formData.accepted}
            onChange={(event) => setFormData({ ...formData, accepted: event.target.checked })}
            className="h-4 w-4 accent-[#c9972d]"
          />
          Tôi đồng ý với <a href="#" className="text-[#9a6e16]">Chính sách bảo mật</a>
        </label>

        <button
          type="submit"
          className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#c9972d] text-[14px] font-bold text-white"
        >
          Gửi yêu cầu
          <Send className="h-4 w-4 fill-white" />
        </button>
      </form>
    </section>
  );
}
