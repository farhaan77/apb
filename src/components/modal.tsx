'use client';
import { useEffect, useRef, useState, type ReactNode, type FormEvent } from 'react';
import { Check, Play, X } from 'lucide-react';
import { teamById } from '@/data/teams';
import { news, videos } from '@/data/news';
import { validateEnquiry } from '@/lib/enquiry';
import { TeamCrest, teamStyle } from './brand';
export type ModalPayload = { type: 'register' | 'sponsor' } | { type: 'team' | 'article' | 'video'; id: string } | { type: 'preview'; title: string; text: string };
const EVENT = 'apb:open-modal';
export function ModalButton({ payload, children, className = '', label }: { payload: ModalPayload; children: ReactNode; className?: string; label?: string }) {
  return <button type="button" className={className} aria-label={label} onClick={() => window.dispatchEvent(new CustomEvent(EVENT, { detail: payload }))}>{children}</button>;
}
export function ModalHost() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [payload, setPayload] = useState<ModalPayload | null>(null);
  useEffect(() => {
    const open = (event: Event) => setPayload((event as CustomEvent<ModalPayload>).detail);
    window.addEventListener(EVENT, open);
    return () => window.removeEventListener(EVENT, open);
  }, []);
  useEffect(() => { if (payload && dialog.current && !dialog.current.open) dialog.current.showModal(); }, [payload]);
  let title = '';
  let content: ReactNode = null;
  if (payload?.type === 'register' || payload?.type === 'sponsor') {
    title = payload.type === 'register' ? 'BRING YOUR TEAM.' : 'BUILD WITH APB.';
    content = <EnquiryForm key={payload.type} kind={payload.type} />;
  } else if (payload?.type === 'team') {
    const team = teamById(payload.id);
    title = team.name.toUpperCase();
    content = <div className="team-detail" style={teamStyle(team)}><TeamCrest team={team} size={140} /><p className="eyebrow">{team.short} / SEASON 01 FRANCHISE PREVIEW</p><p className="team-motto">{team.motto}</p><dl><div><dt>Representing company</dt><dd>{team.company}</dd></div><div><dt>Home city</dt><dd>Mumbai</dd></div><div><dt>Squad</dt><dd>8 illustrative player places</dd></div></dl><p className="fineprint">A fictional franchise and company created for the APB demonstration. Official squads will be announced with confirmed league information.</p><a href="#fixtures" className="button primary" onClick={() => dialog.current?.close()}>Explore fixtures</a></div>;
  } else if (payload?.type === 'article') {
    const story = news.find(item => item.id === payload.id)!;
    title = story.title;
    content = <div className="article-body"><p className="eyebrow">{story.category} / {story.date}</p><p className="article-intro">{story.description}</p>{story.body.map(p => <p key={p}>{p}</p>)}</div>;
  } else if (payload?.type === 'video') {
    const video = videos[Number(payload.id)];
    title = video.title;
    content = <div><div className="video-placeholder"><Play size={48} aria-hidden="true" /><strong>DEMO VIDEO PLACEHOLDER</strong><span>Preview duration: {video.duration}</span></div><p>This is a media preview for the APB homepage prototype. Official footage will appear here when available. No video is playing.</p></div>;
  } else if (payload?.type === 'preview') {
    title = payload.title; content = <div className="article-body"><p className="eyebrow">APB / PROTOTYPE PREVIEW</p><p>{payload.text}</p></div>;
  }
  return <dialog ref={dialog} className="modal" aria-labelledby="modal-title" onClose={() => setPayload(null)}>
    <form method="dialog" className="modal-close-form"><button className="icon-button" aria-label="Close dialog" autoFocus={payload?.type !== 'register' && payload?.type !== 'sponsor'}><X aria-hidden="true" /></button></form>
    <p className="eyebrow lime">IIGNITE PRESENTS / APB SEASON 01</p><h1 id="modal-title">{title}</h1>{content}
  </dialog>;
}
function EnquiryForm({ kind }: { kind: 'register' | 'sponsor' }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = validateEnquiry(Object.fromEntries([...data].map(([key,value])=>[key,String(value)])));
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus());
      return;
    }
    event.currentTarget.reset();
    setSuccess(true);
  };
  return <div>
    <p className="form-notice">Prototype enquiry only. Use sample details. Nothing is sent, stored or registered.</p>
    <div role="status" className={success ? 'form-success' : 'sr-only'}>{success && <><Check aria-hidden="true" /><div><strong>DEMO ENQUIRY COMPLETE</strong><p>The form passed validation. No information was transmitted and no {kind === 'register' ? 'team registration' : 'partnership'} was created.</p></div></>}</div>
    {!success && <form ref={form} onSubmit={submit} noValidate className="enquiry-form">
      <div className="form-grid">{([{ name: 'name', label: 'Your name', type: 'text', auto: 'name' },{ name: 'company', label: 'Company / studio', type: 'text', auto: 'organization' },{ name: 'email', label: 'Email address', type: 'email', auto: 'email' },{ name: 'phone', label: 'Phone (optional)', type: 'tel', auto: 'tel' }] as const).map(field => <div className="field" key={field.name}><label htmlFor={`enquiry-${field.name}`}>{field.label}</label><input autoFocus={field.name === 'name'} id={`enquiry-${field.name}`} name={field.name} type={field.type} autoComplete={field.auto} required={field.name !== 'phone'} maxLength={120} aria-invalid={!!errors[field.name]} aria-describedby={errors[field.name] ? `error-${field.name}` : undefined} />{errors[field.name] && <p id={`error-${field.name}`} className="field-error">{errors[field.name]}</p>}</div>)}</div>
      <div className="field"><label htmlFor="enquiry-interest">{kind === 'register' ? 'Team interest' : 'Partnership interest'}</label><select id="enquiry-interest" name="interest" required aria-invalid={!!errors.interest} aria-describedby={errors.interest ? 'error-interest' : undefined}><option value="">Select an option</option>{(kind === 'register' ? ['Company team', 'Industry player', 'Learn about the format'] : ['Title partnership', 'Associate partnership', 'Equipment / venue', 'Media partnership']).map(option => <option key={option}>{option}</option>)}</select>{errors.interest && <p id="error-interest" className="field-error">{errors.interest}</p>}</div>
      <div className="field"><label htmlFor="enquiry-message">Tell us more (optional)</label><textarea id="enquiry-message" name="message" rows={3} maxLength={1000} /></div>
      <div><label className="check-label" htmlFor="enquiry-consent"><input type="checkbox" id="enquiry-consent" name="consent" required aria-invalid={!!errors.consent} aria-describedby={errors.consent ? 'error-consent' : undefined} /><span>I understand this is a demo and no enquiry will be sent.</span></label>{errors.consent && <p id="error-consent" className="field-error">{errors.consent}</p>}</div>
      <button className="button primary" type="submit">Try demo enquiry</button>
    </form>}
  </div>;
}
