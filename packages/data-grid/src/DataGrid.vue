<script setup>
//----------------------------------------------------------
import { ref, computed, toRaw, useSlots } from 'vue'
//----------------------------------------------------------
const props = defineProps({
  headers: { type: Array },
  items: { type: Array },
  selectable: { type: Boolean, default: true },
});
const emit = defineEmits(["row-selected", "col-selected"]);
//--------------------------------------------------------------
const slots = useSlots();
//----------------------------------------------------------
const canExpand = computed(() => Object.keys(slots).includes("expansion"));
//--------------------------------------------------------------
function columnSelect(h) {
  emit("col-selected", toRaw(h));
}
//--------------------------------------------------------------
function rowSelect(item) {
  if (props.selectable) {
    emit("row-selected", toRaw(item));
  }
}
//----------------------------------------------------------
</script>
<template>
  <table class="data-grid">
    <thead>
      <tr class="data-grid-header">
        <th v-if="canExpand">
          &nbsp;
        </th>
        <th
          :class="[h.cssClass]"
          v-for="h in headers"
          @click="columnSelect(h)"
        >
          <slot :name="`header-${h.tag}`" :item="h">{{ h.label }}</slot>
        </th>
      </tr>
    </thead>
    <tbody>
      <template v-for="i in items">
        <tr
          class="data-grid-data-row"
          :class="{ 'selectable': selectable }"
          @click.stop="rowSelect(i)"
        >
          <td
            class="expansion-column"
            v-if="canExpand"
            @click="i.expanded = !i.expanded"
          >
            <button
              class="btn-collapse btn-collapse-sm"
              :class="{ expanded: i.expanded }"
            >
              <font-awesome-icon
                class="chevron-icon"
                icon="chevron-right"
              ></font-awesome-icon>
            </button>
          </td>

          <td v-for="h in headers">
            <slot :name="`body-${h.tag}`" :item="i">{{ i[h.tag] }}</slot>
          </td>
        </tr>

        <tr v-if="canExpand && i.expanded">
          <td class="expansion-row" :colspan="colSpan">
            <slot name="expansion" :item="i"></slot>
          </td>
        </tr>
      </template>
    </tbody>

  </table>
</template>

<style lang="scss">
.data-grid {
  display: table;
  border-collapse: unset;
  background-color: #fff;
  width: 100%;
  border-spacing: 0;
  margin: 0;
  padding-bottom: 10px;

  thead {
    tr {
      th {
        border-bottom: solid 1px #333;
        background-color: #fff;
        color: #333;
        padding: 8px 10px;
        font-size: 0.75rem;
        font-weight: normal;
        user-select: none;

        &.expansion-column {
          width: 10px;
        }

        &.sortable {
          cursor: ns-resize;
          font-weight: bold;

          .sort-symbol {
            margin-right: 2px;
            font-weight: normal;
            font-size: 0.6rem;
          }
        }
      }
    }
  }

  tbody {
    tr {
      td {
        border: none;
        font-size: 0.75rem;
        padding: 8px 10px;
        background-color: #fff;

        &.expansion-column {
          width: 30px;
        }
        &.expansion-row {
          border-top: solid 1px #eee;
          background-color: rgb(250,250,250);
          box-shadow: 0 5px 5px -5px inset rgba(0,0,0,0.2);
          &:hover {
            background-color: lightblue;
            cursor: pointer;
          }

        }
      }
      &.selectable {
        td {
          background-color: transparent;

          &.expansion-row { 
            &:hover {
              background-color: lightblue;
              cursor: pointer;
            }
          }
        }
        &:hover {
          cursor: pointer;
          background-color: lightblue;
        }
      }
    }
  }

  tfoot {
    tr {
      td {
        border: none;
        border-top: solid 1px #333;
        padding: 10px 20px 0 20px;
        background-color: #fff;
      }
    }
  }


}
</style>