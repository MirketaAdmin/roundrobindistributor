/* Support page copy, transcribed verbatim from the Support Figma frame (1280px). "\n" marks a drawn line break.
   Only the first answer is drawn in the design. The others (`demo: true`) are DEMO answers written on the
   client's instruction ("use temporary/demo content where content is missing"), based only on capabilities the
   site already states. They MUST be reviewed by the RRD product team before launch and replaced with approved
   answers. */

export const SUPPORT_HERO = {
  breadcrumb: 'Support',
  // Figma text has a hard line break after "You"
  title: 'We’re Here to Help You\nGet More from RRD.',
  // Figma text has a hard line break after "your"
  subtitle: 'Find answers, troubleshoot assignment issues, and learn how to manage your\nRound Robin Distributor configuration with enterprise precision.',
};

export const SUPPORT_CATEGORIES = [
  {
    id: 'support-managing',
    icon: 'managing',
    tag: { label: 'Guide', tone: 'blue' },
    cardTitle: 'RRD Managing & Monitoring',
    cardBody: 'Learn how to manage assignment criteria, record updates, enrichment, and distribution configurations.',
    cta: 'Browse Configuration Guides',
    title: 'RRD Managing & Monitoring',
    subtitle: 'Core setup, dynamic criteria definitions, and background enrichment queues.',
    questions: [
      {
        question: 'Adding multiple values in a criteria field?',
        answer:
          'Multiple values for a single field can be added by separating each by semicolon (;). Additionally, for team criteria, there is an option to pick multiple\nvalues directly from the configured Salesforce picklist.',
        open: true,
      },
      {
        question: 'How to manage record update and enrichment with Round Robin Distributor?',
        answer:
          'Base your assignment criteria on the fields that identify the right team, such as region, company type or product. If an enrichment tool fills those fields in after a record is created, make sure they are populated before the record is evaluated, so it matches the intended assignment group.',
        demo: true,
      },
    ],
  },
  {
    id: 'support-troubleshooting',
    icon: 'troubleshooting',
    tag: { label: 'Diagnostics', tone: 'red' },
    cardTitle: 'RRD Troubleshooting',
    cardBody: 'Find solutions to common assignment issues, user availability problems, queue behavior, and processing errors.',
    cta: 'Resolve Routing Issues',
    title: 'RRD Troubleshooting',
    subtitle: 'Find solutions to common assignment and configuration issues across your org.',
    questions: [
      {
        question: 'When does a lead / case / account get assigned to the RRD Queue?',
        answer:
          'A record goes to the RRD queue when it should be distributed by Round Robin Distributor rather than kept by its current owner. From the queue, RRD assigns it to the next eligible team member based on your assignment group criteria, weights, caps and schedules.',
        demo: true,
      },
      {
        question: 'Why are assignments going to the wrong user?',
        answer:
          'Check the assignment group criteria first: a record goes to the first group whose criteria it matches. Then confirm the user is active in the right team, available on the current schedule, and not at a cap or open-record limit. The audit trail shows why each record was assigned.',
        demo: true,
      },
      {
        question: 'Error message during bulk insert of records which is hitting CPU limit?',
        answer:
          'Large bulk inserts can reach Salesforce governor limits when several automations run on the same records. Load the data in smaller batches and review other triggers, flows and processes on the object. If the error continues, contact support with the error text and batch size.',
        demo: true,
      },
      {
        question: 'How to resolve the issue: A specific user in the team is not getting a case/lead?',
        answer:
          'Make sure the user is active in the team and has activated themselves for assignment. Check their schedule, time zone and holidays, and whether they have reached a cap or open-record limit. Also confirm the records they should receive actually match that team’s criteria.',
        demo: true,
      },
      {
        question: 'Running user error in the org?',
        answer:
          'This usually means the user that runs the assignment process is inactive or lacks the permissions it needs. Confirm the running user is an active Salesforce user with access to the objects and fields RRD assigns, then run the assignment again.',
        demo: true,
      },
    ],
  },
  {
    id: 'support-faqs',
    icon: 'faqs',
    tag: { label: 'Knowledge', tone: 'blue' },
    cardTitle: 'RRD Support FAQs',
    cardBody: 'Get answers to frequently asked questions about assignment priorities, distribution cycles, manual assignments, and caps.',
    cta: 'Read Answers & Recipes',
    title: 'Frequently Asked Questions',
    subtitle: 'Behavioral logic, manual overrides, and multi-tier queue balancing.',
    questions: [
      {
        question: 'Handle multiple object teams/users’ assignment with same set of criteria?',
        answer:
          'Create an assignment group for each object and apply the same criteria in each. Teams and users can take part in more than one group, so one team can receive leads and cases distributed by the same rules.',
        demo: true,
      },
      {
        question: 'When does ‘Do Not Apply Round Robin’ Checkbox work?',
        answer:
          'When the checkbox is selected on a record, Round Robin Distributor skips that record and leaves its current owner unchanged. Use it for records that should be assigned manually or kept with a specific owner.',
        demo: true,
      },
      {
        question: 'What is the difference between record distribution and assignment cycle?',
        answer:
          'Record distribution is the overall process of sharing records across a team. An assignment cycle is one complete round in which every eligible team member receives their share before the rotation starts again; the “Assigned records in a current cycle” field tracks progress within that round.',
        demo: true,
      },
      {
        question: 'Can I exclude certain team members from assignment at a time?',
        answer:
          'Yes. A team member can deactivate themselves for assignment, for example during a break or PTO, and schedules and holidays exclude people who are not working. They return to the rotation when they are active again, and PTO catch-up can restore their share.',
        demo: true,
      },
      {
        question: 'How to enforce cap for manually assigned cases?',
        answer:
          'Set caps by hour, day or 30 days on the team so no one receives more than the agreed number of records. To have manually assigned cases count towards those limits, confirm with support how manual assignments are tracked in your configuration.',
        demo: true,
      },
    ],
  },
];
