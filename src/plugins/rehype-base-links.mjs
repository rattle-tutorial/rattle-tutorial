// Lesson links are written as "/contracts/". When the site is served from a sub-folder
// (base "/rattle-tutorial/"), this adds that folder in front of every such link, so the
// same pages work at the top of a domain and inside a folder.
export function rehypeBaseLinks({ base = '/' } = {}) {
	const prefix = base.replace(/\/+$/, '');
	return (tree) => {
		if (!prefix) return;
		const walk = (node) => {
			if (node.type === 'element') {
				for (const attr of ['href', 'src']) {
					const value = node.properties?.[attr];
					if (typeof value === 'string' && value.startsWith('/') && !value.startsWith('//') && !value.startsWith(prefix + '/')) {
						node.properties[attr] = prefix + value;
					}
				}
			}
			if (node.children) node.children.forEach(walk);
		};
		walk(tree);
	};
}
