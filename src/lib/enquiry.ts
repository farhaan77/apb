export function validateEnquiry(data: Record<string,string>) {
  const errors: Record<string,string> = {};
  if ((data.name || '').trim().length < 2) errors.name = 'Enter your name (at least 2 characters).';
  if ((data.company || '').trim().length < 2) errors.company = 'Enter your company or studio name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || '')) errors.email = 'Enter a valid email address.';
  const phone = (data.phone || '').replace(/[\s()+-]/g, '');
  if (phone && !/^\d{7,15}$/.test(phone)) errors.phone = 'Enter 7–15 digits or leave this optional field empty.';
  if (!data.interest) errors.interest = 'Choose an enquiry option.';
  if (!data.consent) errors.consent = 'Confirm that you understand this is a demonstration.';
  return errors;
}
