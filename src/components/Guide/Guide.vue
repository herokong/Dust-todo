<template>
  <q-card class="dust-dialog">
    <q-card-section class="row items-center">
      <div class="text-h6">How DUST-ToDo works</div>
      <q-space />
      <q-btn flat round icon="close" aria-label="Close guide" v-close-popup />
    </q-card-section>
    <q-list padding>
      <q-item v-for="step in steps" :key="step.title">
        <q-item-section avatar><q-icon :name="step.icon" /></q-item-section>
        <q-item-section>
          <q-item-label class="text-weight-medium">{{ step.title }}</q-item-label>
          <q-item-label caption>{{ step.text }}</q-item-label>
        </q-item-section>
      </q-item>
    </q-list>
  </q-card>
</template>

<script>
export default {
  data () {
    return {
      steps: [
        { icon: 'folder', title: 'Create a tab', text: 'Choose New tab on the home screen. Give it a name like School.' },
        { icon: 'far fa-file', title: 'Add a page', text: 'Open School and choose New page. You could name it after a course.' },
        { icon: 'check_box', title: 'Keep track of tasks', text: 'Open the page and choose New task. Tap a task to mark it done or tap it again to reopen it.' },
        { icon: 'more_horiz', title: 'Make changes', text: 'Use the three dots beside a task to edit or delete it.' }
      ]
    }
  }
}
</script>
