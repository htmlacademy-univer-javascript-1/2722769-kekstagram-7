function checkStringLength(str, maxLength) {
  return str.length <= maxLength;
}

function isPalindrome(str) {
  const normalizedStr = str.replaceAll(' ', '').toLowerCase();
  let reversedStr = '';
  for (let i = normalizedStr.length - 1; i >= 0; i--) {
    reversedStr += normalizedStr[i];
  }
  return normalizedStr === reversedStr;
}

function convertTimeToMinutes(time) {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function isMeetingWithinWorkingHours(workStart, workEnd, meetingStart, duration) {
  const start = convertTimeToMinutes(meetingStart);
  const end = start + duration;
  return start >= convertTimeToMinutes(workStart) && end <= convertTimeToMinutes(workEnd);
}

checkStringLength('проверяемая строка', 10);
isPalindrome('нога');
isMeetingWithinWorkingHours('08:00', '17:30', '14:00', 90);

//console.log(checkStringLength('проверяемая строка', 20));
//console.log(checkStringLength('проверяемая строка', 18));
//console.log(checkStringLength('проверяемая строка', 10));

//console.log(isPalindrome('топот'));
//console.log(isPalindrome('Довод'));
//console.log(isPalindrome('Кекс'));
