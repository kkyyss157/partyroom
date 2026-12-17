import { CalendarCheck2, CheckCircle2, Copy, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { GENERATED_IMAGES } from '../data/defaultSiteData';
import { ReservationInquiry, SiteContent, SpaceZone } from '../types/site';
import { ImageWithFallback } from './ImageWithFallback';

interface SocialAndBookingSectionProps {
  content: SiteContent;
  spaces: SpaceZone[];
  preselectedSpaceId: string;
  inquiries: ReservationInquiry[];
  onSubmitInquiry: (inquiry: Omit<ReservationInquiry, 'id' | 'createdAt'>) => void;
}

export function SocialAndBookingSection({
  content,
  spaces,
  preselectedSpaceId,
  inquiries,
  onSubmitInquiry,
}: SocialAndBookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-12-19');
  const [timeSlot, setTimeSlot] = useState('낮 타임 (12:00 – 17:00 · 60,000원~)');
  const [guestCount, setGuestCount] = useState(4);
  const [spaceId, setSpaceId] = useState(preselectedSpaceId || spaces[0]?.id || '');
  const [purpose, setPurpose] = useState('브라이덜 샤워');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [lastSummaryText, setLastSummaryText] = useState('');
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [alertDispatched, setAlertDispatched] = useState(false);

  const naverBookingUrl =
    content.socialLinks.naverBookingUrl ||
    content.socialLinks.naverMapUrl ||
    'https://map.naver.com/p/entry/place/1197523258?placePath=%2Fbooking';

  useEffect(() => {
    if (preselectedSpaceId) {
      setSpaceId(preselectedSpaceId);
    }
  }, [preselectedSpaceId]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('예약자 성함을 입력해 주세요.');
      return;
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 9) {
      setErrorMsg('연락 가능한 휴대폰 번호를 정확히 입력해 주세요.');
      return;
    }
    if (!date) {
      setErrorMsg('희망 날짜를 선택해 주세요.');
      return;
    }

    const selectedSpaceName = spaces.find((s) => s.id === spaceId)?.name ?? '전체 공간 단독 대관';
    const summaryText = [
      `[${content.brandName} 예약 요청 메모]`,
      `• 예약자: ${name.trim()} (${phone.trim()})`,
      `• 희망 일정: ${date} / ${timeSlot}`,
      `• 예상 인원: ${guestCount}명`,
      `• 희망 공간: ${selectedSpaceName}`,
      `• 모임 성격: ${purpose}`,
      message.trim() ? `• 요청 사항: ${message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setLastSummaryText(summaryText);
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
    } catch {
      setCopiedSummary(false);
    }

    let dispatched = false;

    // 1. Netlify Forms submission (automatically notifies owner email/Slack in Netlify production)
    try {
      const formBody = new URLSearchParams({
        'form-name': 'booking-inquiry',
        name: name.trim(),
        phone: phone.trim(),
        date,
        timeSlot,
        guestCount: String(guestCount),
        spaceName: selectedSpaceName,
        purpose,
        message: message.trim(),
      }).toString();

      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formBody,
      });
      if (res.ok && !['localhost', '127.0.0.1'].includes(window.location.hostname)) {
        dispatched = true;
      }
    } catch {
      // Ignore network errors in local preview
    }

    // 2. Optional custom manager webhook (Slack / Discord / Zapier / Make / Apps Script)
    const webhookUrl = content.notificationWebhookUrl?.trim();
    if (webhookUrl) {
      try {
        const res = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: summaryText,
            content: summaryText,
            brandName: content.brandName,
            inquiry: {
              name: name.trim(),
              phone: phone.trim(),
              date,
              timeSlot,
              guestCount,
              spaceName: selectedSpaceName,
              purpose,
              message: message.trim(),
            },
          }),
        });
        if (res.ok) {
          dispatched = true;
        }
      } catch {
        // Ignore webhook CORS/network errors silently
      }
    }

    setAlertDispatched(dispatched);

    onSubmitInquiry({
      name: name.trim(),
      phone: phone.trim(),
      date,
      timeSlot,
      guestCount,
      spaceId,
      purpose,
      message: message.trim(),
    });
    setSubmitted(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  const socialFeedImages = [
    { src: GENERATED_IMAGES.mainHall, caption: '20평 단독 메인 홀 · 대형 테이블 & TV·게임기' },
    { src: GENERATED_IMAGES.diningRoom, caption: '사계절 실내 테라스 · 전기그릴 바비큐 존' },
    { src: GENERATED_IMAGES.terrace, caption: '네이비 소파 & 아트 포스터월 포토존' },
    { src: GENERATED_IMAGES.styling, caption: '인덕션 2구 취사 주방 · 와인잔·전자레인지' },
    { src: GENERATED_IMAGES.terraceWindow, caption: '동탄 시티뷰 창가 인조잔디 캠핑석' },
    { src: GENERATED_IMAGES.hallWide, caption: '최대 12인 모임 가능한 넓은 실내 전경' },
    { src: GENERATED_IMAGES.sofaCorner, caption: '따스한 플로어 조명 감성 소파 코너' },
    { src: GENERATED_IMAGES.restroom, caption: '청결하게 관리되는 마블 타일 전용 화장실' },
  ];

  return (
    <section id="social-booking" className="dg-section-pad">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Social Media Integration Showcase */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-wider" style={{ color: 'var(--dg-accent)' }}>
                공간 아카이브 · 네이버 연동
              </p>
              <h2
                className="font-display dg-section-title font-semibold"
                style={{ color: 'var(--dg-text)', textWrap: 'balance' }}
              >
                실제 공간 갤러리
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={naverBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--dg-accent)',
                  borderRadius: 'var(--dg-radius)',
                }}
              >
                <CalendarCheck2 className="w-4 h-4" />
                <span>네이버 실시간 예약</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {socialFeedImages.map((item) => (
              <div
                key={item.src}
                className="group border overflow-hidden"
                style={{
                  backgroundColor: 'var(--dg-card)',
                  borderColor: 'var(--dg-border)',
                  borderRadius: 'var(--dg-radius)',
                }}
              >
                <div className="aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={item.src}
                    alt={item.caption}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reservation Form + Location Info Split */}
        <div
          id="booking"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 border-t"
          style={{ borderColor: 'var(--dg-border)' }}
        >
          {/* Left: Location & Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-wider" style={{ color: 'var(--dg-accent)' }}>
                네이버 예약 연동 · 오시는 길
              </p>
              <h2
                className="font-display dg-section-title font-semibold"
                style={{ color: 'var(--dg-text)', textWrap: 'balance' }}
              >
                실시간 일정 확인 및 예약
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--dg-muted)' }}>
                네이버 예약에서 실시간 일정 확인과 즉시 예약·결제가 가능하며, 예약 확정 시 네이버 스마트플레이스 앱 푸시·톡톡·문자로 담당자에게 즉시 알림이 전송됩니다. 아래 폼으로 사전 문의를 남기시면 담당자 알림 접수와 함께 네이버 예약 화면으로 연결됩니다.
              </p>
            </div>

            <div
              className="border p-5 space-y-3"
              style={{
                backgroundColor: 'var(--dg-card)',
                borderColor: 'var(--dg-accent)',
                borderRadius: 'var(--dg-radius)',
              }}
            >
              <p className="text-xs font-semibold" style={{ color: 'var(--dg-accent)' }}>
                네이버 스마트플레이스 공식 예약
              </p>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--dg-text)' }}>
                낮 타임(12:00–17:00) · 올데이(12:00–22:00) · 올나잇(19:00–익일 10:00) 실시간 예약 가능
              </p>
              <a
                href={naverBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white transition-colors duration-150"
                style={{
                  backgroundColor: 'var(--dg-accent)',
                  borderRadius: 'var(--dg-radius)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--dg-accent-hover)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--dg-accent)';
                }}
              >
                <CalendarCheck2 className="w-4 h-4" />
                <span>네이버 예약 바로가기</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div
              className="border p-5 space-y-4"
              style={{
                backgroundColor: 'var(--dg-surface)',
                borderColor: 'var(--dg-border)',
                borderRadius: 'var(--dg-radius)',
              }}
            >
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--dg-accent)' }} />
                <div className="space-y-1 min-w-0">
                  <p
                    className="font-medium text-[clamp(11px,2.75vw,12.5px)] lg:text-[12.5px] xl:text-[13px] tracking-tight whitespace-nowrap"
                    style={{ color: 'var(--dg-text)' }}
                  >
                    {content.address}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--dg-muted)' }}>
                    {content.parkingNote}
                  </p>
                  <a
                    href={content.socialLinks.naverMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium underline underline-offset-4 pt-1"
                    style={{ color: 'var(--dg-accent)' }}
                  >
                    <span>네이버 지도에서 위치 보기</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t flex items-start gap-3" style={{ borderColor: 'var(--dg-border)' }}>
                <Phone className="w-4 h-4 mt-1 shrink-0" style={{ color: 'var(--dg-accent)' }} />
                <div className="space-y-1 text-sm">
                  <p className="font-medium tabular-nums" style={{ color: 'var(--dg-text)' }}>
                    {content.phone}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--dg-muted)' }}>
                    {content.hoursSummary} · {content.email}
                  </p>
                </div>
              </div>
            </div>

            {inquiries.length > 0 && (
              <div
                className="border p-5 space-y-3"
                style={{
                  backgroundColor: 'var(--dg-card)',
                  borderColor: 'var(--dg-border)',
                  borderRadius: 'var(--dg-radius)',
                }}
              >
                <p className="text-xs font-semibold" style={{ color: 'var(--dg-text)' }}>
                  최근 접수된 예약 문의 ({inquiries.length}건)
                </p>
                <ul className="space-y-2">
                  {inquiries.slice(0, 3).map((inq) => (
                    <li
                      key={inq.id}
                      className="text-xs flex items-center justify-between gap-2 pb-2 border-b last:border-b-0 last:pb-0"
                      style={{ borderColor: 'var(--dg-border)', color: 'var(--dg-muted)' }}
                    >
                      <span className="truncate">
                        {inq.name}님 · {inq.purpose} ({inq.guestCount}인)
                      </span>
                      <span className="tabular-nums shrink-0">{inq.date}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right: Booking Inquiry Form */}
          <div
            className="lg:col-span-7 border p-6 sm:p-8"
            style={{
              backgroundColor: 'var(--dg-card)',
              borderColor: 'var(--dg-border)',
              borderRadius: 'var(--dg-radius)',
            }}
          >
            {submitted ? (
              <div className="py-6 space-y-5">
                <div className="text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 mx-auto" style={{ color: 'var(--dg-accent)' }} />
                  <h3 className="font-display text-xl font-semibold" style={{ color: 'var(--dg-text)' }}>
                    {alertDispatched ? '예약 요청이 담당자 알림과 함께 접수되었습니다' : '예약 요청 메모가 준비되었습니다'}
                  </h3>
                  <p className="text-sm max-w-md mx-auto leading-relaxed" style={{ color: 'var(--dg-muted)' }}>
                    {copiedSummary
                      ? '예약 정보가 클립보드에 자동 복사되었으며 홈페이지 예약 접수 내역이 기록되었습니다. 아래 버튼으로 네이버 예약 페이지에서 최종 일정을 확정해 주세요.'
                      : '아래 버튼을 눌러 네이버 예약 페이지에서 날짜와 패키지를 선택해 최종 예약을 확정해 주세요.'}
                  </p>
                </div>

                {lastSummaryText && (
                  <pre
                    className="p-4 text-xs leading-relaxed border whitespace-pre-wrap"
                    style={{
                      backgroundColor: 'var(--dg-surface)',
                      borderColor: 'var(--dg-border)',
                      color: 'var(--dg-text)',
                      borderRadius: 'var(--dg-radius)',
                    }}
                  >
                    {lastSummaryText}
                  </pre>
                )}

                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <a
                    href={naverBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white"
                    style={{
                      backgroundColor: 'var(--dg-accent)',
                      borderRadius: 'var(--dg-radius)',
                    }}
                  >
                    <CalendarCheck2 className="w-4 h-4" />
                    <span>네이버 예약 페이지에서 확정하기</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  {content.naverTalkUrl?.trim() && (
                    <a
                      href={content.naverTalkUrl.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-medium border"
                      style={{
                        borderColor: 'var(--dg-border)',
                        color: 'var(--dg-text)',
                        borderRadius: 'var(--dg-radius)',
                      }}
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>네이버 톡톡으로 알리기</span>
                    </a>
                  )}

                  {content.managerEmail?.trim() && (
                    <a
                      href={`mailto:${encodeURIComponent(content.managerEmail.trim())}?subject=${encodeURIComponent(
                        `[${content.brandName}] 예약 문의 알림`
                      )}&body=${encodeURIComponent(lastSummaryText)}`}
                      className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-medium border"
                      style={{
                        borderColor: 'var(--dg-border)',
                        color: 'var(--dg-text)',
                        borderRadius: 'var(--dg-radius)',
                      }}
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>이메일로 바로 보내기</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={async () => {
                      if (!lastSummaryText) return;
                      await navigator.clipboard.writeText(lastSummaryText);
                      setCopiedSummary(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-medium border"
                    style={{
                      borderColor: 'var(--dg-border)',
                      color: 'var(--dg-text)',
                      borderRadius: 'var(--dg-radius)',
                    }}
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedSummary ? '메모 복사됨' : '메모 다시 복사'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-3 text-xs font-medium"
                    style={{ color: 'var(--dg-muted)' }}
                  >
                    다시 작성
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="inq-name" className="block text-xs font-medium" style={{ color: 'var(--dg-text)' }}>
                      예약자 성함 *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="예: 김하은"
                      className="w-full px-3.5 py-2.5 text-sm border focus:outline-none"
                      style={{
                        backgroundColor: 'var(--dg-bg)',
                        borderColor: 'var(--dg-border)',
                        color: 'var(--dg-text)',
                        borderRadius: 'var(--dg-radius)',
                      }}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="inq-phone" className="block text-xs font-medium" style={{ color: 'var(--dg-text)' }}>
                      연락처 *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="010-0000-0000"
                      className="w-full px-3.5 py-2.5 text-sm border focus:outline-none tabular-nums"
                      style={{
                        backgroundColor: 'var(--dg-bg)',
                        borderColor: 'var(--dg-border)',
                        color: 'var(--dg-text)',
                        borderRadius: 'var(--dg-radius)',
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="inq-date" className="block text-xs font-medium" style={{ color: 'var(--dg-text)' }}>
                      희망 날짜 *
                    </label>
                    <input
                      id="inq-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border focus:outline-none tabular-nums"
                      style={{
                        backgroundColor: 'var(--dg-bg)',
                        borderColor: 'var(--dg-border)',
                        color: 'var(--dg-text)',
                        borderRadius: 'var(--dg-radius)',
                      }}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="inq-time" className="block text-xs font-medium" style={{ color: 'var(--dg-text)' }}>
                      희망 타임
                    </label>
                    <select
                      id="inq-time"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border focus:outline-none"
                      style={{
                        backgroundColor: 'var(--dg-bg)',
                        borderColor: 'var(--dg-border)',
                        color: 'var(--dg-text)',
                        borderRadius: 'var(--dg-radius)',
                      }}
                    >
                      <option value="낮 타임 (12:00 – 17:00 · 60,000원~)">낮 타임 (12:00 – 17:00 · 60,000원~)</option>
                      <option value="올데이 (12:00 – 22:00 · 110,000원~)">올데이 (12:00 – 22:00 · 110,000원~)</option>
                      <option value="밤 타임 올나잇 (19:00 – 익일 10:00 · 120,000원~)">밤 타임 올나잇 (19:00 – 익일 10:00 · 120,000원~)</option>
                      <option value="맞춤 시간 및 옵션 협의">맞춤 시간 및 옵션 협의</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="inq-guests" className="block text-xs font-medium" style={{ color: 'var(--dg-text)' }}>
                      예상 인원 (최대 12명)
                    </label>
                    <input
                      id="inq-guests"
                      type="number"
                      min={1}
                      max={12}
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value) || 4)}
                      className="w-full px-3.5 py-2.5 text-sm border focus:outline-none tabular-nums"
                      style={{
                        backgroundColor: 'var(--dg-bg)',
                        borderColor: 'var(--dg-border)',
                        color: 'var(--dg-text)',
                        borderRadius: 'var(--dg-radius)',
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="inq-space" className="block text-xs font-medium" style={{ color: 'var(--dg-text)' }}>
                      희망 공간 존
                    </label>
                    <select
                      id="inq-space"
                      value={spaceId}
                      onChange={(e) => setSpaceId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border focus:outline-none"
                      style={{
                        backgroundColor: 'var(--dg-bg)',
                        borderColor: 'var(--dg-border)',
                        color: 'var(--dg-text)',
                        borderRadius: 'var(--dg-radius)',
                      }}
                    >
                      {spaces.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                      <option value="all-zones">전체 공간 단독 대관 (올인원)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="inq-purpose" className="block text-xs font-medium" style={{ color: 'var(--dg-text)' }}>
                      모임 성격
                    </label>
                    <select
                      id="inq-purpose"
                      value={purpose}
                      onChange={(e) => setPurpose(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border focus:outline-none"
                      style={{
                        backgroundColor: 'var(--dg-bg)',
                        borderColor: 'var(--dg-border)',
                        color: 'var(--dg-text)',
                        borderRadius: 'var(--dg-radius)',
                      }}
                    >
                      <option value="브라이덜 샤워">브라이덜 샤워</option>
                      <option value="생일·기념일 파티">생일·기념일 파티</option>
                      <option value="프라이빗 와인·다이닝">프라이빗 와인·다이닝</option>
                      <option value="소규모 워크숍·세미나">소규모 워크숍·세미나</option>
                      <option value="브랜드 팝업·촬영">브랜드 팝업·촬영</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="inq-msg" className="block text-xs font-medium" style={{ color: 'var(--dg-text)' }}>
                    요청 사항 (생화 세팅, 케이터링 등)
                  </label>
                  <textarea
                    id="inq-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="실내 전기그릴 바비큐 옵션 추가, 반려견 동반 여부, 희망 테이블 세팅 등을 남겨주세요."
                    className="w-full px-3.5 py-2.5 text-sm border focus:outline-none resize-y"
                    style={{
                      backgroundColor: 'var(--dg-bg)',
                      borderColor: 'var(--dg-border)',
                      color: 'var(--dg-text)',
                      borderRadius: 'var(--dg-radius)',
                    }}
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 text-sm font-medium text-white transition-colors duration-150"
                  style={{
                    backgroundColor: 'var(--dg-accent)',
                    borderRadius: 'var(--dg-radius)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--dg-accent-hover)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--dg-accent)';
                  }}
                >
                  예약 접수 및 담당자 알림 · 네이버 예약 진행
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
