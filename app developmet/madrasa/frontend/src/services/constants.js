export const DEPARTMENTS = ['কিরাত বিভাগ', 'হিফজ বিভাগ', 'কিতাব বিভাগ'];

export const CLASSES = {
  'কিরাত বিভাগ': ['১ম শ্রেণী', '২য় শ্রেণী', '৩য় শ্রেণী'],
  'হিফজ বিভাগ': ['নাজেরা বিভাগ', 'হিফজুল কুরআন বিভাগ'],
  'কিতাব বিভাগ': ['ইয়াজ দহম', 'দহম', 'মিঝান', 'নাহবেমীর', 'হিদায়াতুন্নাহু', 'কাফিয়া', 'শরহে বেকায়া', 'জালালাইন', 'মিশকাত', 'দাওরা'],
};

export const DEPT_COLORS = {
  'কিরাত বিভাগ': 'bg-emerald-100 text-emerald-800',
  'হিফজ বিভাগ': 'bg-amber-100 text-amber-800',
  'কিতাব বিভাগ': 'bg-blue-100 text-blue-800',
};

export const formatDate = (date) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' });
};
