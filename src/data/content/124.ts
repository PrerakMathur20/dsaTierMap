import type { ProblemContent } from '../types';

export const content124: ProblemContent = {
  statement: `Given a list of accounts where each element accounts[i] is a list of strings, where the first element accounts[i][0] is a name, and the rest of the elements are emails representing emails of the account. Now, we would like to merge these accounts. Two accounts definitely belong to the same person if there is some common email to both accounts. Note that even if two accounts have the same name, they may belong to different people. A person can have any number of accounts initially, but all of their accounts definitely have the same name. After merging the accounts, return the accounts in the format: first element is the name, followed by sorted emails. The accounts can be returned in any order.`,

  examples: [
    {
      input: 'accounts = [["John","johnsmith@mail.com","john_newyork@mail.com"],["John","johnsmith@mail.com","john00@mail.com"],["Mary","mary@mail.com"],["John","johnnybravo@mail.com"]]',
      output: '[["John","john00@mail.com","john_newyork@mail.com","johnsmith@mail.com"],["Mary","mary@mail.com"],["John","johnnybravo@mail.com"]]',
      explanation: 'First two Johns merged (share johnsmith@mail.com). Third John is different.',
    },
  ],

  constraints: [
    '1 <= accounts.length <= 1000',
    '2 <= accounts[i].length <= 10',
    '1 <= accounts[i][j].length <= 30',
    'accounts[i][0] consists of English letters',
    'accounts[i][j] (j > 0) is a valid email',
  ],

  hints: [
    'Each email belongs to exactly one person.',
    'Use Union-Find with emails as nodes.',
    'Union all emails within the same account.',
    'Group emails by their root.',
    'Map one email to the account name for output.',
  ],

  approaches: [
    {
      name: 'Brute Force',
      summary: 'Pairwise comparison of all accounts.',
      timeComplexity: 'O(n² * m)',
      spaceComplexity: 'O(n * m)',
      whenToUse: 'Simple but slow.',
    },
    {
      name: 'Optimized',
      summary: 'Union-Find on emails.',
      timeComplexity: 'O(n * m * α(n*m))',
      spaceComplexity: 'O(n * m)',
      whenToUse: 'Optimal solution.',
    },
    {
      name: 'Best',
      summary: 'Same Union-Find. DFS on email graph also works.',
      timeComplexity: 'O(n * m * α(n*m))',
      spaceComplexity: 'O(n * m)',
      whenToUse: 'Standard solution.',
    },
  ],

  solutions: [
    {
      approach: 'Optimized',
      language: 'Python',
      code: `from collections import defaultdict

def accountsMerge(accounts: list[list[str]]) -> list[list[str]]:
    parent = {}
    rank = {}
    email_to_name = {}

    def find(x):
        if x not in parent:
            parent[x] = x
            rank[x] = 0
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]

    def union(x, y):
        px, py = find(x), find(y)
        if px == py:
            return
        if rank[px] < rank[py]:
            px, py = py, px
        parent[py] = px
        if rank[px] == rank[py]:
            rank[px] += 1

    # Build Union-Find structure
    for account in accounts:
        name = account[0]
        first_email = account[1]

        for email in account[1:]:
            email_to_name[email] = name
            union(first_email, email)

    # Group emails by root
    groups = defaultdict(list)
    for email in email_to_name:
        root = find(email)
        groups[root].append(email)

    # Build result
    result = []
    for root, emails in groups.items():
        name = email_to_name[root]
        result.append([name] + sorted(emails))

    return result`,
      explanation: `Union-Find on emails.

Key insight: Union all emails within an account.
If accounts share an email, they'll be in same component.

Step 1: Build Union-Find
- For each account, union all its emails together
- Track email -> name mapping

Step 2: Group emails
- Find root of each email
- Group emails by their root

Step 3: Build result
- For each group: [name, sorted emails]

Why union first email with all others?
- Transitive: a~b and b~c implies a~c
- Unioning e1~e2, e1~e3, ... links all
- More unions than needed but simpler

Time: O(n*m * α(n*m)) for union operations
Space: O(n*m) for all emails`,
    },
    {
      approach: 'Optimized',
      language: 'C++',
      code: `class Solution {
    unordered_map<string, string> parent;
    unordered_map<string, int> rank_;

    string find(const string& x) {
        if (parent.find(x) == parent.end()) {
            parent[x] = x;
            rank_[x] = 0;
        }
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    void unite(const string& x, const string& y) {
        string px = find(x), py = find(y);
        if (px == py) return;

        if (rank_[px] < rank_[py]) swap(px, py);
        parent[py] = px;
        if (rank_[px] == rank_[py]) rank_[px]++;
    }

public:
    vector<vector<string>> accountsMerge(vector<vector<string>>& accounts) {
        unordered_map<string, string> emailToName;

        for (auto& account : accounts) {
            string name = account[0];
            for (int i = 1; i < account.size(); i++) {
                emailToName[account[i]] = name;
                if (i > 1) {
                    unite(account[1], account[i]);
                }
            }
        }

        unordered_map<string, vector<string>> groups;
        for (auto& [email, name] : emailToName) {
            groups[find(email)].push_back(email);
        }

        vector<vector<string>> result;
        for (auto& [root, emails] : groups) {
            sort(emails.begin(), emails.end());
            vector<string> merged = {emailToName[root]};
            merged.insert(merged.end(), emails.begin(), emails.end());
            result.push_back(merged);
        }

        return result;
    }
};`,
      explanation: `C++ implementation with string keys.

Using unordered_map for Union-Find with string keys.
- No need to map strings to integers
- find() initializes lazily

This problem is practical:
- Email deduplication
- User account merging
- Social network friend suggestions

The Union-Find naturally handles:
- Transitive connections (friend of friend)
- Incremental updates (new accounts added)`,
    },
    {
      approach: 'Optimized',
      language: 'Java',
      code: `class Solution {
    private Map<String, String> parent = new HashMap<>();
    private Map<String, Integer> rank = new HashMap<>();

    public List<List<String>> accountsMerge(List<List<String>> accounts) {
        Map<String, String> emailToName = new HashMap<>();

        for (List<String> account : accounts) {
            String name = account.get(0);
            String firstEmail = account.get(1);

            for (int i = 1; i < account.size(); i++) {
                String email = account.get(i);
                emailToName.put(email, name);
                union(firstEmail, email);
            }
        }

        Map<String, List<String>> groups = new HashMap<>();
        for (String email : emailToName.keySet()) {
            String root = find(email);
            groups.computeIfAbsent(root, k -> new ArrayList<>()).add(email);
        }

        List<List<String>> result = new ArrayList<>();
        for (String root : groups.keySet()) {
            List<String> emails = groups.get(root);
            Collections.sort(emails);
            List<String> merged = new ArrayList<>();
            merged.add(emailToName.get(root));
            merged.addAll(emails);
            result.add(merged);
        }

        return result;
    }

    private String find(String x) {
        parent.putIfAbsent(x, x);
        rank.putIfAbsent(x, 0);
        if (!parent.get(x).equals(x)) {
            parent.put(x, find(parent.get(x)));
        }
        return parent.get(x);
    }

    private void union(String x, String y) {
        String px = find(x), py = find(y);
        if (px.equals(py)) return;

        if (rank.get(px) < rank.get(py)) {
            String temp = px; px = py; py = temp;
        }
        parent.put(py, px);
        if (rank.get(px).equals(rank.get(py))) {
            rank.put(px, rank.get(px) + 1);
        }
    }
}`,
      explanation: `Java implementation.

computeIfAbsent() is useful for building groups:
groups.computeIfAbsent(root, k -> new ArrayList<>()).add(email)

This problem demonstrates Union-Find with:
- Non-integer keys (strings)
- Lazy initialization
- Post-processing to extract groups

Alternative: Graph + DFS
- Build graph with edges between emails in same account
- DFS to find connected components
- Same complexity, different style`,
    },
  ],

  dryRun: [
    {
      step: 1,
      description: 'Account 1: ["John","a@","b@"]. Union a@ with b@.',
      state: { parent: '{a@:a@, b@:a@}', emailToName: '{a@:John, b@:John}' },
    },
    {
      step: 2,
      description: 'Account 2: ["John","a@","c@"]. Union a@ with c@.',
      state: { parent: '{a@:a@, b@:a@, c@:a@}', emailToName: '{a@:John, b@:John, c@:John}' },
    },
    {
      step: 3,
      description: 'Account 3: ["Mary","m@"]. New component.',
      state: { parent: '{..., m@:m@}', emailToName: '{..., m@:Mary}' },
    },
    {
      step: 4,
      description: 'Group by root: {a@: [a@,b@,c@], m@: [m@]}.',
      state: { groups: '{a@: [a@,b@,c@], m@: [m@]}' },
    },
    {
      step: 5,
      description: 'Build result with sorted emails.',
      state: { result: '[["John","a@","b@","c@"],["Mary","m@"]]' },
    },
  ],
};
