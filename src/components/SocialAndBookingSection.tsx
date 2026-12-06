import { CheckCircle2, ExternalLink, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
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

  useEffect(() => {
    if (preselectedSpaceId) {
      setSpaceId(preselectedSpaceId);
    }
  }, [preselectedSpaceId]);

  const handleSubmit = (e: FormEvent) => {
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
    { src: GENERATED_IMAGES.hero, caption: '이든앤스페이스 4층 데일리가든 메인 홀' },
    { src: GENERATED_IMAGES.mainHall, caption: '기준 4인 · 최대 12인 프라이빗 라운지' },
    { src: GENERATED_IMAGES.diningRoom, caption: '실내 테라스 & 브라이덜 샤워 테이블' },
    { src: GENERATED_IMAGES.styling, caption: '기념일 · 생일 파티 테이블 스타일링' },
  ];

  return (
    <section id="social-booking" className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
        {/* Social Media Integration Showcase */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-wider" style={{ color: 'var(--dg-accent)' }}>
                소셜 미디어 연동
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-semibold"
                style={{ color: 'var(--dg-text)', textWrap: 'balance' }}
              >
                인스타그램 & 실시간 채널 아카이브
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={content.socialLinks.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium border whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--dg-card)',
                  borderColor: 'var(--dg-border)',
                  color: 'var(--dg-text)',
                  borderRadius: 'var(--dg-radius)',
                }}
              >
                <Instagram className="w-4 h-4" style={{ color: 'var(--dg-accent)' }} />
                <span>{content.socialLinks.instagramHandle}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>

              <a
                href={content.socialLinks.kakaoChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium border whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--dg-card)',
                  borderColor: 'var(--dg-border)',
                  color: 'var(--dg-text)',
                  borderRadius: 'var(--dg-radius)',
                }}
              >
                <MessageCircle className="w-4 h-4" style={{ color: 'var(--dg-accent)' }} />
                <span>카카오톡 채널 상담</span>
              </a>

              <a
                href={content.socialLinks.naverBlogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium border whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--dg-card)',
                  borderColor: 'var(--dg-border)',
                  color: 'var(--dg-text)',
                  borderRadius: 'var(--dg-radius)',
                }}
              >
                <span>네이버 블로그</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {socialFeedImages.map((item) => (
              <a
                key={item.caption}
                href={content.socialLinks.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border overflow-hidden"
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
                <p className="p-3.5 text-xs leading-snug line-clamp-1" style={{ color: 'var(--dg-muted)' }}>
                  {item.caption}
                </p>
              </a>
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
                예약 및 오시는 길
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-semibold"
                style={{ color: 'var(--dg-text)', textWrap: 'balance' }}
              >
                프라이빗 대관 예약 문의
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--dg-muted)' }}>
                원하시는 날짜와 공간 존을 선택해 남겨주시면, 담당 디렉터가 당일 내 확정 가능 여부와 맞춤 스타일링 견적을 안내해 드립니다.
              </p>
            </div>

            <div
              className="border p-6 space-y-4"
              style={{
                backgroundColor: 'var(--dg-surface)',
                borderColor: 'var(--dg-border)',
                borderRadius: 'var(--dg-radius)',
              }}
            >
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 shrink-0" style={{ color: 'var(--dg-accent)' }} />
                <div className="space-y-1 text-sm">
                  <p className="font-medium" style={{ color: 'var(--dg-text)' }}>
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
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 mx-auto" style={{ color: 'var(--dg-accent)' }} />
                <h3 className="font-display text-xl font-semibold" style={{ color: 'var(--dg-text)' }}>
                  예약 문의가 정상 접수되었습니다
                </h3>
                <p className="text-sm max-w-md mx-auto leading-relaxed" style={{ color: 'var(--dg-muted)' }}>
                  남겨주신 일정과 공간 구성을 확인한 뒤 영업시간 기준 2시간 이내에 연락드리겠습니다.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 text-sm font-medium text-white"
                  style={{
                    backgroundColor: 'var(--dg-accent)',
                    borderRadius: 'var(--dg-radius)',
                  }}
                >
                  추가 문의 작성하기
                </button>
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
                  예약 가능 일정 및 견적 문의하기
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
