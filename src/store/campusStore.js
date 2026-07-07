import { reactive } from 'vue'

const buildings = reactive([
  { id: 1, name: '学武楼（1号楼）', description: '教学楼，主要用于自习和上课' },
  { id: 2, name: '德旺图书馆', description: '图书馆，提供大量自习座位' },
  { id: 3, name: '文宣楼(4号楼）', description: '教学楼，配备多媒体教室' },
  { id: 4, name: '坤銮楼（2号楼）', description: '实验楼，部分区域开放自习' },
  { id: 5, name: '西部片区2号楼', description: '新建教学楼，设施齐全' }
])

const classrooms = reactive([
  { id: 1, buildingId: 1, name: 'G102', floor: 1, open: true, hasAirConditioner: true, deleted: false, deletedAt: null },
  { id: 2, buildingId: 1, name: 'G103', floor: 1, open: true, hasAirConditioner: true, deleted: false, deletedAt: null },
  { id: 3, buildingId: 1, name: 'G109', floor: 1, open: true, hasAirConditioner: false, deleted: false, deletedAt: null },
  { id: 4, buildingId: 1, name: 'G110', floor: 1, open: false, hasAirConditioner: false, deleted: false, deletedAt: null },
  { id: 5, buildingId: 2, name: '1楼A区', floor: 1, open: true, hasAirConditioner: true, deleted: false, deletedAt: null },
  { id: 6, buildingId: 2, name: '1楼B区', floor: 1, open: true, hasAirConditioner: true, deleted: false, deletedAt: null },
  { id: 7, buildingId: 2, name: '1楼C区', floor: 1, open: true, hasAirConditioner: false, deleted: false, deletedAt: null },
  { id: 8, buildingId: 2, name: '2楼A区', floor: 2, open: true, hasAirConditioner: true, deleted: false, deletedAt: null },
  { id: 9, buildingId: 2, name: '2楼B区', floor: 2, open: false, hasAirConditioner: false, deleted: false, deletedAt: null },
  { id: 10, buildingId: 2, name: '2楼C区', floor: 2, open: true, hasAirConditioner: true, deleted: false, deletedAt: null }
])

const seats = reactive({})
for (let i = 1; i <= 10; i++) {
  const seatCount = i <= 4 ? 24 : 36
  seats[i] = []
  for (let j = 1; j <= seatCount; j++) {
    const row = String.fromCharCode(65 + Math.floor((j - 1) / 6))
    const col = ((j - 1) % 6) + 1
    seats[i].push({
      id: `${i}-${j}`,
      no: `${row}-${col}`,
      hasSocket: j % 4 === 0 || j % 4 === 1,
      deleted: false
    })
  }
}

const bookings = reactive([
  { id: 1, studentId: 1, roomId: 1, seatId: '1-1', date: '2026-07-07', startTime: '08:00', endTime: '12:00', status: 'completed', statusText: '已完成' },
  { id: 2, studentId: 1, roomId: 5, seatId: '5-5', date: '2026-07-07', startTime: '14:00', endTime: '18:00', status: 'waiting_signin', statusText: '待签到' },
  { id: 3, studentId: 1, roomId: 2, seatId: '2-3', date: '2026-07-08', startTime: '10:00', endTime: '14:00', status: 'not_started', statusText: '未开始' },
  { id: 4, studentId: 2, roomId: 5, seatId: '5-10', date: '2026-07-07', startTime: '16:00', endTime: '20:00', status: 'not_started', statusText: '未开始' }
])

const users = reactive([
  { id: 1, name: '张三', studentId: '22920242201234', creditScore: 85, inBlacklist: false, blacklistReason: '', phone: '138****1234', email: 'zhangsan@xxx.com' },
  { id: 2, name: '李四', studentId: '22920242201235', creditScore: 60, inBlacklist: true, blacklistReason: '多次违约', phone: '139****5678', email: 'lisi@xxx.com' },
  { id: 3, name: '王五', studentId: '22920242201236', creditScore: 95, inBlacklist: false, blacklistReason: '', phone: '137****9012', email: 'wangwu@xxx.com' },
  { id: 4, name: '赵六', studentId: '22920242201237', creditScore: 45, inBlacklist: true, blacklistReason: '信誉积分过低', phone: '136****3456', email: 'zhaoliu@xxx.com' },
  { id: 5, name: '孙七', studentId: '22920242201238', creditScore: 100, inBlacklist: false, blacklistReason: '', phone: '135****7890', email: 'sunqi@xxx.com' }
])

const blacklistRecords = reactive([])

const systemSettings = reactive({
  advanceMinutes: 30,
  signinTimeout: 15,
  timeoutMinutes: 30,
  deductionScore: 5,
  creditRefreshMonths: 1,
  minCreditScore: 80,
  openTime: '06:00',
  closeTime: '23:59'
})

export function useCampusStore() {
  return {
    buildings,
    classrooms,
    seats,
    bookings,
    users,
    blacklistRecords,
    systemSettings,
    addBuilding(building) {
      buildings.push({ ...building, id: Date.now() })
    },
    updateBuilding(id, updates) {
      const index = buildings.findIndex(b => b.id === id)
      if (index !== -1) {
        buildings[index] = { ...buildings[index], ...updates }
      }
    },
    deleteBuilding(id) {
      const index = buildings.findIndex(b => b.id === id)
      if (index !== -1) {
        buildings.splice(index, 1)
      }
    },
    addClassroom(classroom) {
      classrooms.push({ ...classroom, id: Date.now(), deleted: false, deletedAt: null })
      seats[Date.now()] = []
    },
    updateClassroom(id, updates) {
      const index = classrooms.findIndex(c => c.id === id)
      if (index !== -1) {
        classrooms[index] = { ...classrooms[index], ...updates }
      }
    },
    deleteClassroom(id) {
      const index = classrooms.findIndex(c => c.id === id)
      if (index !== -1) {
        classrooms[index].deleted = true
        classrooms[index].deletedAt = new Date().toISOString()
      }
    },
    restoreClassroom(id) {
      const index = classrooms.findIndex(c => c.id === id)
      if (index !== -1) {
        classrooms[index].deleted = false
        classrooms[index].deletedAt = null
      }
    },
    addSeat(classroomId, seat) {
      if (!seats[classroomId]) {
        seats[classroomId] = []
      }
      seats[classroomId].push({ ...seat, id: `${classroomId}-${Date.now()}`, deleted: false })
    },
    updateSeat(classroomId, seatId, updates) {
      const classroomSeats = seats[classroomId] || []
      const index = classroomSeats.findIndex(s => s.id === seatId)
      if (index !== -1) {
        classroomSeats[index] = { ...classroomSeats[index], ...updates }
      }
    },
    toggleSeatDeleted(classroomId, seatId) {
      const classroomSeats = seats[classroomId] || []
      const index = classroomSeats.findIndex(s => s.id === seatId)
      if (index !== -1) {
        classroomSeats[index].deleted = !classroomSeats[index].deleted
      }
    },
    importSeats(classroomId, newSeats) {
      if (!seats[classroomId]) {
        seats[classroomId] = []
      }
      const existingNos = new Set(seats[classroomId].map(s => s.no))
      let addedCount = 0
      newSeats.forEach(seat => {
        if (!existingNos.has(seat.no)) {
          seats[classroomId].push({
            ...seat,
            id: `${classroomId}-${Date.now()}-${Math.random()}`,
            deleted: false
          })
          addedCount++
        }
      })
      return addedCount
    },
    addBooking(booking) {
      bookings.push({ ...booking, id: Date.now() })
    },
    updateBooking(id, updates) {
      const index = bookings.findIndex(b => b.id === id)
      if (index !== -1) {
        bookings[index] = { ...bookings[index], ...updates }
      }
    },
    addToBlacklist(userId, reason) {
      const user = users.find(u => u.id === userId)
      if (user) {
        user.inBlacklist = true
        user.blacklistReason = reason
        blacklistRecords.push({
          id: Date.now(),
          userId,
          reason,
          createdAt: new Date().toISOString()
        })
      }
    },
    removeFromBlacklist(userId) {
      const user = users.find(u => u.id === userId)
      if (user) {
        user.inBlacklist = false
        user.blacklistReason = ''
      }
    },
    updateUser(id, updates) {
      const index = users.findIndex(u => u.id === id)
      if (index !== -1) {
        users[index] = { ...users[index], ...updates }
      }
    },
    deleteUser(id) {
      const index = users.findIndex(u => u.id === id)
      if (index !== -1) {
        users.splice(index, 1)
      }
    },
    importUsers(newUsers) {
      newUsers.forEach(user => {
        const existing = users.find(u => u.studentId === user.studentId)
        if (!existing) {
          users.push({
            ...user,
            id: Date.now() + Math.random(),
            inBlacklist: false,
            blacklistReason: ''
          })
        }
      })
    },
    updateCreditScore(userId, score) {
      const user = users.find(u => u.id === userId)
      if (user) {
        user.creditScore = Math.max(0, Math.min(100, score))
        if (user.creditScore < systemSettings.minCreditScore) {
          user.inBlacklist = true
          user.blacklistReason = '信誉积分过低'
        } else {
          user.inBlacklist = false
          user.blacklistReason = ''
        }
      }
    },
    updateSystemSettings(updates) {
      Object.assign(systemSettings, updates)
    },
    getBuildingById(id) {
      return buildings.find(b => b.id === id)
    },
    getBuildingName(id) {
      const building = buildings.find(b => b.id === id)
      return building ? building.name : ''
    },
    getClassroomById(id) {
      return classrooms.find(c => c.id === id)
    },
    getClassroomsByBuilding(buildingId) {
      return classrooms.filter(c => c.buildingId === buildingId && !c.deleted)
    },
    getSeatsByClassroom(classroomId) {
      return seats[classroomId] || []
    },
    getBookingsByStudent(studentId) {
      return bookings.filter(b => b.studentId === studentId)
    },
    getActiveClassrooms() {
      return classrooms.filter(c => !c.deleted)
    },
    getDeletedClassrooms() {
      return classrooms.filter(c => c.deleted)
    }
  }
}
