const BIRTH_DATE = new Date(2012, 1, 14);

export function getAge(today = new Date()): number {
  let age = today.getFullYear() - BIRTH_DATE.getFullYear();
  const hasHadBirthday =
    today.getMonth() > BIRTH_DATE.getMonth() ||
    (today.getMonth() === BIRTH_DATE.getMonth() && today.getDate() >= BIRTH_DATE.getDate());

  if (!hasHadBirthday) age -= 1;
  return age;
}

export function withAge(text: string, age = getAge()): string {
  return text.replaceAll('{age}', String(age));
}