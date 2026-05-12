import type { ProblemContent } from '../types';

export const content21: ProblemContent = {
  statement: `Given a string s, determine if it is a palindrome, considering only alphanumeric characters and ignoring cases. A string is a palindrome if it reads the same forward and backward.`,

  examples: [
    {
      input: 's = "A man, a plan, a canal: Panama"',
      output: 'true',
      explanation: 'After removing non-alphanumeric characters and converting to lowercase: "amanaplanacanalpanama", which is a palindrome.',
    },
    {
      input: 's = "race a car"',
      output: 'false',
      explanation: '"raceacar" is not a palindrome.',
    },
    {
      input: 's = " "',
      output: 'true',
      explanation: 'Empty string after removing non-alphanumeric is considered a palindrome.',
    },
  ],

  constraints: [
    '1 <= s.length <= 2 * 10^5',
    's consists only of printable ASCII characters',
  ],

  hints: [
    'Use two pointers: one from the start, one from the end.',
    'Skip non-alphanumeric characters by moving the pointers.',
    'Compare characters case-insensitively.',
    'If any comparison fails, return false immediately.',
    'If pointers meet or cross without finding a mismatch, it is a palindrome.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Create a new string with only alphanumeric characters, then check if it equals its reverse.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      whenToUse: 'Simple but uses extra space.',
    },
    {
      name: 'Optimized',
      summary: 'Two pointers without creating a new string. Skip non-alphanumeric characters in-place.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Optimal solution with constant space.',
    },
    {
      name: 'Best',
      summary: 'Same two-pointer approach. This is the standard O(1) space solution.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      whenToUse: 'Always prefer this for palindrome validation.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `def isPalindrome(s: str) -> bool:
    left, right = 0, len(s) - 1

    while left < right:
        # Skip non-alphanumeric from left
        while left < right and not s[left].isalnum():
            left += 1

        # Skip non-alphanumeric from right
        while left < right and not s[right].isalnum():
            right -= 1

        # Compare characters (case-insensitive)
        if s[left].lower() != s[right].lower():
            return False

        left += 1
        right -= 1

    return True`,
      explanation: `Two pointers approach that works directly on the original string.

For each step:
1. Move left pointer past any non-alphanumeric characters
2. Move right pointer past any non-alphanumeric characters
3. Compare the characters at both pointers (case-insensitive)
4. If they don't match, it's not a palindrome
5. Move both pointers inward and repeat

The inner while loops ensure we only compare alphanumeric characters.

Python's isalnum() returns True for letters and digits, False for everything else.`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `bool isPalindrome(string s) {
    int left = 0, right = s.size() - 1;

    while (left < right) {
        // Skip non-alphanumeric from left
        while (left < right && !isalnum(s[left])) {
            left++;
        }

        // Skip non-alphanumeric from right
        while (left < right && !isalnum(s[right])) {
            right--;
        }

        // Compare characters (case-insensitive)
        if (tolower(s[left]) != tolower(s[right])) {
            return false;
        }

        left++;
        right--;
    }

    return true;
}`,
      explanation: `C++ implementation using isalnum() and tolower() from <cctype>.

isalnum(c) returns non-zero if c is alphanumeric.
tolower(c) converts uppercase to lowercase, leaves other characters unchanged.

The algorithm processes each character at most once, giving O(n) time with O(1) extra space.`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `public boolean isPalindrome(String s) {
    int left = 0, right = s.length() - 1;

    while (left < right) {
        // Skip non-alphanumeric from left
        while (left < right && !Character.isLetterOrDigit(s.charAt(left))) {
            left++;
        }

        // Skip non-alphanumeric from right
        while (left < right && !Character.isLetterOrDigit(s.charAt(right))) {
            right--;
        }

        // Compare characters (case-insensitive)
        if (Character.toLowerCase(s.charAt(left)) !=
            Character.toLowerCase(s.charAt(right))) {
            return false;
        }

        left++;
        right--;
    }

    return true;
}`,
      explanation: `Java version using Character class methods.

Character.isLetterOrDigit() checks for alphanumeric characters.
Character.toLowerCase() handles case conversion.

The condition left < right is checked in all while loops to prevent pointer crossing during skipping.`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 's = "A man, a plan, a canal: Panama". left = 0, right = 29.',
      state: { left: '0', right: '29', chars: 'A...a' },
    },
    {
      step: 2,
      description: 's[0]="A" is alphanumeric. s[29]="a" is alphanumeric. Compare: "a" == "a". Match!',
      state: { left: '0', right: '29', compare: 'a == a', result: 'match' },
    },
    {
      step: 3,
      description: 'Move pointers. left = 1, right = 28. s[1]=" " not alphanumeric, skip. left = 2.',
      state: { left: '2', right: '28', chars: 'm...m' },
    },
    {
      step: 4,
      description: 's[2]="m", s[28]="m". Compare: "m" == "m". Match! Continue...',
      state: { left: '2', right: '28', compare: 'm == m', result: 'match' },
    },
    {
      step: 5,
      description: 'Continue comparing... All pairs match: a-a, n-n, a-a, p-p, l-l, a-a, n-n, a-a, c-c, a-a, n-n, a-a, l-l, p-p.',
      state: { status: 'all matching' },
    },
    {
      step: 6,
      description: 'Pointers meet in the middle. All characters matched. Return true.',
      state: { result: 'true' },
    },
  ],
};
