/*
  DEMO ARTICLE CONTENT — written for launch on the client's instruction ("use realistic, relevant demo content
  until the final approved content is supplied"). Every body below is placeholder copy built only from RRD's
  documented capabilities (no statistics or customer claims). Replace each entry when the approved article
  arrives; the page layout, routing and cards read everything from here.

  Shape (same as the designed article, src/data/article.js): tags, title { lead, accent, tail }, heroAlt,
  intro, sectionTitle, sectionBody [[runs]], gaps [{ title, body [[runs]] }], hashtags.
*/

export const DEMO_CONTENT = {
  'omni-channel-alternative': {
    tags: [
      { label: 'RevOps Architecture', tone: 'blue' },
      { label: 'Salesforce Native', tone: 'green' },
    ],
    title: { lead: 'Round Robin Distribution: ', accent: 'Better Alternative', tail: ' to Omni-Channel' },
    heroAlt: 'Revenue operations team reviewing routing dashboards on a large screen',
    intro:
      'Salesforce Omni-Channel is built for real-time service work: it pushes chats, calls and cases to agents who are online right now. Many teams try to stretch it into lead and record distribution, and quickly run into its limits. Round Robin Distributor (RRD) was designed for exactly that job.',
    sectionTitle: 'Where Omni-Channel Stops Fitting',
    sectionBody: [
      [
        'Omni-Channel routes work items based on presence and capacity, which is ideal for a live support queue. Record distribution has different needs: fair shares over a day or month, rules by territory or product, schedules and holidays, and an explanation of why each record went where it did.',
      ],
    ],
    gaps: [
      {
        title: 'Fair Distribution, Not Just Availability',
        body: [
          [
            'RRD distributes records evenly across active team members, with weighted allocation when senior reps or top closers should receive a larger share, on purpose and on record. Caps by hour, day or 30 days prevent overload, and PTO catch-up compensates reps for days off.',
          ],
        ],
      },
      {
        title: 'Rules You Can Explain',
        body: [
          [
            'Assignment follows the criteria you configure, such as region, company type, product or past account relationships. A full audit trail records why each assignment happened, so the question "why did she get that lead?" always has an answer.',
          ],
        ],
      },
      {
        title: 'Any Object, Running Natively',
        body: [
          [
            'RRD works with leads, cases, opportunities, accounts and custom objects. It runs as a native Salesforce application alongside your existing assignment rules, with no external API calls.',
          ],
        ],
      },
    ],
    hashtags: ['#OmniChannel', '#LeadRouting', '#RevOps'],
  },

  'lead-distribution': {
    tags: [
      { label: 'Workload Balance', tone: 'blue' },
      { label: 'Sales Operations', tone: 'green' },
    ],
    title: { lead: 'Salesforce Lead Distribution: ', accent: 'Efficient Assignment', tail: ' Through Round Robin Distributor' },
    heroAlt: 'Sales operations lead reviewing a holographic lead distribution dashboard',
    intro:
      'Lead distribution is the process of assigning incoming leads to skilled and qualified sales representatives. Done well, every rep gets a fair share and every lead reaches someone who can work it quickly. Done badly, leads sit unowned and top performers burn out.',
    sectionTitle: 'What Good Lead Distribution Looks Like',
    sectionBody: [
      [
        'A dependable distribution process balances three things: fairness across the team, speed for every new record, and control over the rules. Round Robin Distributor brings all three into Salesforce without custom code.',
      ],
    ],
    gaps: [
      {
        title: 'Balance the Workload',
        body: [
          [
            'Round robin without cherry-picking distributes records evenly across active team members. Open-record limits pause new assignments when a rep already has too many open leads, so capacity is respected.',
          ],
        ],
      },
      {
        title: 'Respond Faster',
        body: [
          [
            'Speed-to-lead reassignment moves a record to the next rep in line when the first rep does not respond within your window. Automated distribution from queues clears overnight backlogs without manual routing.',
          ],
        ],
      },
      {
        title: 'Route by Your Own Criteria',
        body: [
          [
            'Route by region, company type, product, past account relationships or any field, and respect team- and person-level schedules, time zones and holidays so records only go to people who are working.',
          ],
        ],
      },
    ],
    hashtags: ['#LeadDistribution', '#SalesOps', '#Salesforce'],
  },

  'round-robin-best-practices': {
    tags: [
      { label: 'Best Practice Guide', tone: 'blue' },
      { label: 'Implementation', tone: 'green' },
    ],
    title: { lead: 'Salesforce Round Robin Lead Assignment: ', accent: 'Best Practices', tail: ' with RRD' },
    heroAlt: 'Sales team reviewing assignment results together on a laptop',
    intro:
      'If you are a Salesforce Admin or Sales Manager, you need a way to route inbound leads to the most suitable sales reps. These practices help you set up round robin assignment that stays fair, fast and easy to explain as your team grows.',
    sectionTitle: 'Start With Clear Teams and Rules',
    sectionBody: [
      [
        'Before switching anything on, decide which teams receive which records and why. Write the criteria down in plain language first; it makes the configuration simpler and the results easier to defend.',
      ],
    ],
    gaps: [
      {
        title: 'Use Weights and Caps Deliberately',
        body: [
          [
            'Give a larger share to senior reps only when it is a conscious decision, and set caps by hour, day or 30 days so no one is overloaded while others wait.',
          ],
        ],
      },
      {
        title: 'Keep Schedules Current',
        body: [
          [
            'Maintain team- and person-level schedules, including part-time and half-day, plus time zones and holidays. Use PTO catch-up so time off does not cost reps their share of the pipeline.',
          ],
        ],
      },
      {
        title: 'Review the Audit Trail',
        body: [
          [
            'Check the audit trail regularly. It shows why each record was assigned, which makes it easy to spot a rule that needs adjusting before it becomes a complaint.',
          ],
        ],
      },
    ],
    hashtags: ['#RoundRobin', '#SalesforceAdmin', '#BestPractices'],
  },

  'weighted-vs-skill-based': {
    tags: [
      { label: 'Workload Balance', tone: 'blue' },
      { label: 'Routing Strategy', tone: 'green' },
    ],
    title: { lead: 'Weighted vs Skill-Based Routing: ', accent: 'Finding Balance', tail: '' },
    heroAlt: 'Assignment rules configuration screen listing lead, case and opportunity distribution',
    intro:
      'Weighted routing decides how much work each rep receives. Skill-based routing decides which rep is qualified for a record. Most teams need both, and the trick is combining them without making assignment unpredictable.',
    sectionTitle: 'Two Questions Every Assignment Answers',
    sectionBody: [
      [
        'Every assignment answers "who can handle this record?" and "who should get the next one?". Criteria-based routing answers the first; weighted round robin answers the second.',
      ],
    ],
    gaps: [
      {
        title: 'Filter by Criteria First',
        body: [
          [
            'Use criteria and relationship routing to narrow the pool to qualified reps, for example by region, product or past account relationships.',
          ],
        ],
      },
      {
        title: 'Then Share Work by Weight',
        body: [
          [
            'Within that pool, weighted allocation gives senior reps or top closers a larger share, on purpose and on record, while everyone else still receives a fair flow of records.',
          ],
        ],
      },
      {
        title: 'Protect Capacity',
        body: [
          [
            'Caps and open-record limits keep the highest-weighted reps from being overloaded, so weighting rewards performance without creating backlogs.',
          ],
        ],
      },
    ],
    hashtags: ['#WeightedRouting', '#SkillBasedRouting', '#RevOps'],
  },

  'eliminate-sla-breaches': {
    tags: [
      { label: 'Speed-to-Lead & SLA', tone: 'blue' },
      { label: 'Service Cloud', tone: 'green' },
    ],
    title: { lead: 'How to Eliminate ', accent: 'SLA Breaches', tail: ' in Service Cloud' },
    heroAlt: 'Service dashboard showing assignment workload and availability',
    intro:
      'Most SLA breaches start before anyone works the case: it waits in a queue, or it is assigned to someone who is unavailable. Fixing assignment is often the fastest way to protect response times.',
    sectionTitle: 'Make Sure Every Case Has an Active Owner',
    sectionBody: [
      [
        'A case assigned to an agent who is offline is as good as unassigned. Schedules, time zones and holidays make sure cases only go to people who are working.',
      ],
    ],
    gaps: [
      {
        title: 'Route Urgent Cases First',
        body: [
          [
            'Priority case routing sends urgent cases to the best-suited available agents first, instead of the next name in a list.',
          ],
        ],
      },
      {
        title: 'Reassign When No One Responds',
        body: [
          [
            'If an agent does not respond within your window, the record moves to the next agent in line and the non-responder is skipped, so a busy or absent agent never silently holds a case.',
          ],
        ],
      },
      {
        title: 'Clear Queues Automatically',
        body: [
          [
            'Automated distribution from queues clears overnight backlogs without manual routing, so the morning shift starts with owned cases rather than a pile.',
          ],
        ],
      },
    ],
    hashtags: ['#ServiceCloud', '#SLA', '#CaseRouting'],
  },

  'multi-timezone': {
    tags: [
      { label: 'Workload Balance', tone: 'blue' },
      { label: 'Global Teams', tone: 'green' },
    ],
    title: { lead: 'Managing Multi-Timezone Teams with ', accent: 'Out-of-Office Logic', tail: '' },
    heroAlt: 'Two colleagues reviewing assignments together on a laptop',
    intro:
      'When a team spans time zones, "next rep in line" depends on who is actually working right now. Assignment that ignores schedules sends records to people who are asleep, on holiday or out of office.',
    sectionTitle: 'Assign Only to People Who Are Working',
    sectionBody: [
      [
        'Team- and person-level schedules, including part-time and half-day, let RRD skip anyone who is off. Time zones and holidays are part of the same rules.',
      ],
    ],
    gaps: [
      {
        title: 'Hand Over Between Regions',
        body: [
          [
            'As one region finishes its day, new records flow to the next region that is working, without anyone moving them by hand.',
          ],
        ],
      },
      {
        title: 'Handle Time Off Fairly',
        body: [
          [
            'PTO catch-up compensates reps for days off so they do not lose their share of the pipeline when they return.',
          ],
        ],
      },
      {
        title: 'Let Reps Control Their Availability',
        body: [
          [
            'Users can activate or deactivate themselves for assignment, for example when they take a break, so availability is always current.',
          ],
        ],
      },
    ],
    hashtags: ['#GlobalTeams', '#Scheduling', '#LeadRouting'],
  },

  'custom-object-automation': {
    tags: [
      { label: 'Implementation Guide', tone: 'blue' },
      { label: 'Custom Objects', tone: 'green' },
    ],
    title: { lead: 'Automating ', accent: 'Custom Object Distribution', tail: ' in Salesforce' },
    heroAlt: 'Round Robin Distributor routing leads, cases and records to the right teams',
    intro:
      'Leads and cases are only part of the picture. Opportunities, accounts and custom objects also need owners, and assigning them by hand does not scale.',
    sectionTitle: 'Beyond Leads and Cases',
    sectionBody: [
      [
        'Native assignment rules cover leads and cases. RRD distributes any Salesforce object, standard or custom, with the same fairness and control.',
      ],
    ],
    gaps: [
      {
        title: 'Pick the Object and the Criteria',
        body: [
          [
            'Choose the object, then route by any of its fields, the same way you would route leads.',
          ],
        ],
      },
      {
        title: 'Reuse Your Teams',
        body: [
          [
            'Teams, weights, caps and schedules apply to custom objects too, so you do not maintain a second set of rules.',
          ],
        ],
      },
      {
        title: 'Keep Existing Automation',
        body: [
          [
            'RRD runs alongside your existing Salesforce assignment rules, so you can add custom-object distribution without rebuilding what already works.',
          ],
        ],
      },
    ],
    hashtags: ['#CustomObjects', '#SalesforceAutomation', '#RevOps'],
  },

  'zero-egress-security': {
    tags: [
      { label: 'Security & Native Architecture', tone: 'blue' },
      { label: 'Compliance', tone: 'green' },
    ],
    title: { lead: 'Zero-Egress Security & ', accent: 'In-Org Compliance', tail: ' for RevOps' },
    heroAlt: 'Deterministic business rules compared with a probabilistic AI black box',
    intro:
      'Routing touches your most sensitive records: prospects, customers and the cases they raise. Where the routing logic runs matters as much as what it does.',
    sectionTitle: 'Keep Routing Inside Salesforce',
    sectionBody: [
      [
        'RRD runs natively in your Salesforce org and needs no external API calls, so assignment does not require sending records to an outside service.',
      ],
    ],
    gaps: [
      {
        title: 'Rules You Can Read',
        body: [
          [
            'Assignment follows deterministic rules you configure, rather than an opaque model, so every outcome can be traced and explained.',
          ],
        ],
      },
      {
        title: 'An Audit Trail by Default',
        body: [
          [
            'Each assignment is recorded with the reason it happened, which supports internal reviews and access questions.',
          ],
        ],
      },
      {
        title: 'Install From AppExchange',
        body: [
          [
            'RRD is installed from the Salesforce AppExchange and works with your existing security model and assignment rules.',
          ],
        ],
      },
    ],
    hashtags: ['#DataSecurity', '#Compliance', '#SalesforceNative'],
  },
};
