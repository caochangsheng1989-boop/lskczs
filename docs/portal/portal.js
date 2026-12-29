const search = document.querySelector('#search');
const period = document.querySelector('#period');
const type = document.querySelector('#type');
const catalog = document.querySelector('#catalog');
const count = document.querySelector('#count');
const template = document.querySelector('#resource-card');

function populateOptions(select, field) {
  const values = [...new Set(resources.map(resource => resource[field]))];
  values.sort((a, b) => a.localeCompare(b, 'zh-CN'));
  for (const value of values) {
    select.add(new Option(value, value));
  }
}

function createCard(resource) {
  const card = template.content.cloneNode(true);
  const cover = card.querySelector('.cover');
  if (resource.cover) {
    cover.href = resource.url;
    cover.querySelector('img').src = resource.cover;
  } else {
    cover.remove();
  }
  card.querySelector('.category').textContent = `${resource.period} / ${resource.type}`;
  const title = card.querySelector('.resource-link');
  title.textContent = resource.title;
  title.href = resource.url;
  card.querySelector('.summary').textContent = resource.summary;
  card.querySelector('.credit').textContent = resource.credit || '';
  const open = card.querySelector('.open');
  open.href = resource.url;
  open.setAttribute('aria-label', `打开资源：${resource.title}`);
  return card;
}

function render() {
  const terms = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const matches = resources.filter(resource => {
    const searchable = [
      resource.title, resource.period, resource.type, resource.summary, ...(resource.keywords || []),
    ].join(' ').toLocaleLowerCase();
    return (!period.value || resource.period === period.value)
      && (!type.value || resource.type === type.value)
      && terms.every(term => searchable.includes(term));
  });
  catalog.replaceChildren(...matches.map(createCard));
  count.textContent = matches.length
    ? `${matches.length} 项资源`
    : '没有找到匹配的资源。试试其他关键词，或选择全部时期和类型。';
}

populateOptions(period, 'period');
populateOptions(type, 'type');
search.addEventListener('input', render);
period.addEventListener('change', render);
type.addEventListener('change', render);
render();
