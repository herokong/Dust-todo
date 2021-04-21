<template>
<div>

  <div v-if="Object.keys(user).length">
  <q-item-label header class="text-black text-weight-medium">Name</q-item-label>
    <q-item>
      <q-item-section >
          <q-card flat bordered class="text-grey">
            <q-card-section class="email-block ellipsis">
              {{ user.name }}
            </q-card-section>
        </q-card>
      </q-item-section>

      <q-item-section >
        <q-item-label>
          <span class="text-weight-medium">Display name and Username</span>
        </q-item-label>
        <q-item-label caption>
          Your name will be appear on the top right corner close to our icon.
        </q-item-label>
      </q-item-section>

      <q-item-section side>
        <div class="text-grey-8">
          <q-btn size="12px" flat dense round icon="create" @click="editName = !editName"/>
        </div>
      </q-item-section>
    </q-item>
  </div>

  <div v-if="Object.keys(user).length">
    <q-item-label header class="text-black text-weight-medium">Email</q-item-label>
    <q-item>
      <q-item-section >
          <q-card flat bordered class="text-grey">
            <q-card-section class="email-block ellipsis">
              {{ user.email }}
            </q-card-section>
        </q-card>
      </q-item-section>

      <q-item-section >
        <q-item-label>
          <span class="text-weight-medium">Email address</span>
        </q-item-label>
        <q-item-label caption dense>
          Your email address can be use for login and recover your password.
        </q-item-label>
      </q-item-section>

      <q-item-section side>
        <div class="text-grey-8">
          <q-btn size="12px" flat dense round icon="create" @click="editEmail = !editEmail"/>
        </div>
      </q-item-section>
    </q-item>
  </div>
    
    <q-item v-if="Object.keys(user).length">
      <q-item-section >
        <q-item-label>
          <span class="text-weight-medium">Change your password</span>
        </q-item-label>
        <q-item-label caption>
          Is your password too old or hard to remember? Let's change it now.
        </q-item-label>
      </q-item-section>

      <q-item-section side>
        <div class="text-grey-8">
          <q-btn size="12px" flat dense round icon="create" @click="editPass = !editPass"/>
        </div>
      </q-item-section>
    </q-item>

    <q-item v-if="Object.keys(user).length">
      <q-item-section >
        <q-item-label>
          <span class="text-weight-medium">Delete Account</span>
        </q-item-label>
        <q-item-label caption>
          After you deleted your account, you cannot recover it back.
        </q-item-label>
      </q-item-section>

      <q-item-section side>
        <div class="text-grey-8">
          <q-btn size="12px" flat dense round icon="delete" @click="deleteUser = !deleteUser"/>
        </div>
      </q-item-section>
    </q-item>

    <q-item v-if="Object.keys(user).length == 0">
      <q-item-section >
        <q-item-label>
          <span class="text-weight-medium">Create real account</span>
        </q-item-label>
        <q-item-label caption>
          You are login as an anonymous. All your data will be lose after you logout. If you want to save your data
          create an official account now.
        </q-item-label>
      </q-item-section>

      <q-item-section side>
        <div class="text-grey-8">
          <q-btn size="12px" flat dense round @click="connectAcc = !connectAcc"><q-icon class="far fa-address-card"/></q-btn>
        </div>
      </q-item-section>
    </q-item>

    <q-dialog v-model="connectAcc" persistent>
      <AccForm 
        @closePopUp="connectAcc = false"
      />
    </q-dialog>

    <q-dialog v-model="editName" persistent>
      <Edit 
        :info='"Username"'
        :prop='user.name'
        @closePopUp="editName = false"
      />
    </q-dialog>

    <q-dialog v-model="editEmail" persistent>
      <Edit 
        :info='"Email"'
        :prop='user.email'
        @closePopUp="editEmail = false"
      />
    </q-dialog>

    <q-dialog v-model="editPass" persistent>
      <Edit 
        :info='"Password"'
        :prop='""'
        @closePopUp="editPass = false"
      />
    </q-dialog>

    <q-dialog v-model="deleteUser" persistent>
      <DeleteAcc 
        @closePopUp="deleteUser = false"
      />
    </q-dialog>
    
</div>
</template>

<script>
import { mapActions } from "vuex";
export default {
  components: {
    AccForm: require('./ConnectAcc.vue').default,
    Edit: require('./EditForm.vue').default,
    DeleteAcc: require('./DeleteAcc.vue').default
  },
  props: {
    user: Object,
  },
  data() {
    return {
      connectAcc: false,
      editName: false,
      editEmail: false,
      editPass: false,
      deleteUser: false,
    }
  },
  methods: {

  }
}
</script>

<style>
@media screen and (max-width: 320px) {
.email-block {
  max-width: 100px;
}
}
</style>