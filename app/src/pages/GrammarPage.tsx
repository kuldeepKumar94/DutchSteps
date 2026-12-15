import { useMemo, useState } from 'react';
import { topics } from '../data/learning';
import { useLearningStore } from '../store/learningStore';
import { DEFAULTS, TOPIC_FILTERS, TOPIC_GROUP_LABELS, TOPIC_STATUS_LABELS } from '../constants/app';
import type { TopicStatus } from '../types';
import { PageHeading } from '../components/PageHeading';

export function GrammarPage() {
  const [filter, setFilter] = useState<(typeof TOPIC_FILTERS)[number]['id']>('all');
  const [search, setSearch] = useState('');
  const chapterStatus = useLearningStore(state => state.chapterStatus);
  const setTopicStatus = useLearningStore(state => state.setTopicStatus);
  const counts = useMemo(() => ({
    secure: Object.values(chapterStatus).filter(status => status === 'secure').length,
    active: Object.values(chapterStatus).filter(status => status === 'practising' || status === 'review').length,
  }), [chapterStatus]);
  const shownTopics = topics.map((topic, index) => ({ ...topic, index })).filter(topic => (filter === 'all' || topic.group === filter) && topic.title.toLowerCase().includes(search.toLowerCase()));

  return <div className="page-stack"><PageHeading eyebrow="NEDACA · 21 TOPICS" title="Grammar you can use" description="Move each topic as your confidence changes. These groups are a study guide, not official CEFR labels." aside={`${counts.secure} / ${topics.length} secure`} />
    <div className="grammar-summary"><div><strong>{counts.secure}</strong><span>secure</span></div><div><strong>{counts.active}</strong><span>in progress</span></div><div><strong>{topics.length - counts.secure - counts.active}</strong><span>to explore</span></div></div>
    <div className="grammar-toolbar"><div className="filter-tabs">{TOPIC_FILTERS.map(item => <button key={item.id} className={`filter-button ${filter === item.id ? 'active' : ''}`} onClick={() => setFilter(item.id)}>{item.label}</button>)}</div><label className="search-box"><span aria-hidden="true">⌕</span><input type="search" aria-label="Search grammar topics" placeholder="Find a topic" value={search} onChange={event => setSearch(event.target.value)} /></label></div>
    <div className="topic-grid">{shownTopics.map(topic => {
      const status = chapterStatus[topic.index] ?? DEFAULTS.topicStatus;
      return <article key={topic.title} className={`topic-card ${status === 'secure' ? 'topic-secure' : ''}`}><span className={`topic-num ${topic.group}`}>{String(topic.index + 1).padStart(2, '0')}</span><div className="topic-content"><span className="topic-group">{TOPIC_GROUP_LABELS[topic.group]}</span><h2>{topic.title}</h2><p>Booklet · pages {topic.pages}</p><label className="sr-only" htmlFor={`topic-${topic.index}`}>Progress for {topic.title}</label><select id={`topic-${topic.index}`} value={status} onChange={event => setTopicStatus(topic.index, event.target.value as TopicStatus)}>{Object.entries(TOPIC_STATUS_LABELS).map(([value, label]) => <option value={value} key={value}>{label}</option>)}</select></div><span className="topic-check" aria-hidden="true">{status === 'secure' ? '✓' : '·'}</span></article>;
    })}</div>
    <p className="data-note">Topic order is adapted from your Nedaca grammar source. The PDF itself is not included in the project.</p>
  </div>;
}
