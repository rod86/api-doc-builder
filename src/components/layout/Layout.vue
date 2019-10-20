<template>
    <div class="layout">
        <b-navbar type="dark" variant="primary" fixed="top" class="flex-md-nowrap py-0 shadow">
            <b-navbar-brand href="#">API Docs Builder</b-navbar-brand>
        </b-navbar>

        <b-container fluid>
            <b-row>
                <b-col cols="2" tag="nav" class="sidebar">
                    <div class="sidebar-sticky">
                        <Navigation />
                    </div>
                </b-col>
                <b-col cols="10" tag="main" role="main" class="px-4 ml-auto">
                    <div class="page-title" v-if="hasPageTitle">
                       <h1 class="h2"> <slot name="title" /></h1>
                    </div>

                    <div :class="{'page-content': true, 'no-title': !hasPageTitle }">
                        <b-container fluid>
                            <slot name="content" />
                        </b-container>
                    </div>
                </b-col>
            </b-row>
        </b-container>
    </div>
</template>
<script>
import Navigation from './Navigation'

export default {
    name: "Layout",
    components: {
        Navigation
    },
    computed: {
        hasPageTitle() {
            return this.$slots['title'];
        }
    }
}
</script>

<style scoped>
/* Header */
.navbar-brand {
    padding-top: .75rem;
    padding-bottom: .75rem;
    font-size: 1rem;
    height: 48px;
    /* background-color: rgba(0, 0, 0, .25); */
    /* box-shadow: inset -1px 0 0 rgba(0, 0, 0, .25); */
}

/* Sidebar */
.sidebar {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  z-index: 100; /* Behind the navbar */
  padding: 48px 0 0; /* Height of navbar */
  background-color: #232B2D;
}

.sidebar-sticky {
  position: relative;
  top: 0;
  height: calc(100vh - 48px);
  padding-top: .5rem;
  overflow-x: hidden;
  overflow-y: auto; /* Scrollable contents if viewport is shorter than content. */
}

/* Content */
[role="main"] {
  padding-top: 48px; /* Space for fixed navbar */
}
.page-title {
    padding-top: 1rem;
    padding-bottom: .3rem;
    margin-bottom: 1.5rem;
    border-bottom: 1px solid #dee2e6;
}
.page-content.no-title {
    padding-top: 2rem;
}
</style>