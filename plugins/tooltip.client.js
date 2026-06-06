import Vue from 'vue'

Vue.directive("tooltip", (el, binding) => {
  const position = binding.arg || "top"
  const tooltipText = binding.value || "Tooltip text"

  el.setAttribute("position", position)
  el.setAttribute("tooltip", tooltipText)
})