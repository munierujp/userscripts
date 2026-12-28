import Dexie from 'dexie'
import type { Table } from 'dexie'
import type { Restaurant } from './models/Restaurant.js'

export class Database extends (Dexie as unknown as typeof Dexie['default']) {
  restaurants!: Table<Restaurant>

  constructor () {
    super('munierujp-tabelog-blocker')
    this.version(1).stores({
      restaurants: 'id'
    })
  }
}
