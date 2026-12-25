import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import HomeView from './HomeView.vue';

describe('HomeView', () => {
  it('links to the products page', () => {
    const RouterLink = { props: ['to'], template: '<a :href="to"><slot /></a>' };
    const wrapper = mount(HomeView, { global: { stubs: { RouterLink } } });
    expect(wrapper.find('a').attributes('href')).toBe('/products');
  });

  it('displays company address and phone number', () => {
    const RouterLink = { props: ['to'], template: '<a :href="to"><slot /></a>' };
    const wrapper = mount(HomeView, { global: { stubs: { RouterLink } } });
    const contact = wrapper.find('.company-contact');
    expect(contact.exists()).toBe(true);
    expect(contact.text()).toContain('5777 Brookside Rd, Independence OH 44131');
    expect(contact.text()).toContain('321-591-0093');
  });
});
