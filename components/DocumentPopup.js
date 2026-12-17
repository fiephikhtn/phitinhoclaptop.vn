'use client';

import { useEffect } from 'react';

export default function DocumentPopup({ isOpen, onClose, fileUrl, title }) {
  if (!isOpen) return null;

  const isPdf = fileUrl.toLowerCase().endsWith('.pdf');
  const isWord = /\.(doc|docx)$/i.test(fileUrl);

  useEffect(() => {
    const esc = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [onClose]);

  const viewer = isPdf ? (
    <embed
      src={fileUrl}
      type="application/pdf"
      style={{ width: '100%', height: '70vh', border: 0 }}
      title={title}
    />
  ) : isWord ? (
    <>
      <iframe
        src={`https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(fileUrl)}`}
        style={{ width: '100%', height: '70vh', border: 0 }}
        title={title}
        allowFullScreen
      ></iframe>
      <p className="doc-hint">
        Nếu tài liệu Word không hiển thị, vui lòng{' '}
        <a href={fileUrl} target="_blank" rel="noopener noreferrer">tải về</a>
        để mở trong Word.
      </p>
    </>
  ) : (
    <p className="doc-hint">
      Định dạng tệp không được hỗ trợ xem trực tiếp.{' '}
      <a href={fileUrl} target="_blank" rel="noopener noreferrer">Tải về tệp</a>.
    </p>
  );

  return (
    <>
      <div
        className="doc-popup-backdrop"
        onClick={onClose}
        role="presentation"
      />
      <div className="doc-popup" role="dialog" aria-modal="true" aria-label={title}>
        <button className="doc-popup-close" onClick={onClose} aria-label="Đóng">×</button>
        <h3 className="doc-popup-title">{title}</h3>
        <div className="doc-popup-viewer">{viewer}</div>
        {!isPdf && !isWord && (
          <a className="doc-download" href={fileUrl} target="_blank" rel="noopener noreferrer">Tải về</a>
        )}
      </div>
    </>
  );
}
