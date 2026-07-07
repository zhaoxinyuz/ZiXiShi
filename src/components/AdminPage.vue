<template>
  <div class="admin-page">
    <div class="header-bar">
      <div class="header-left">
        <div class="header-icon">
          <div class="icon-circle"></div>
          <div class="icon-triangle"></div>
        </div>
        <span class="header-text">智能自习室预约管理平台</span>
      </div>
      <button class="logout-btn" @click="handleLogout">退出登录</button>
    </div>
    <div class="content">
      <div class="sidebar">
        <div class="menu-item" :class="{ active: currentPage === 'home' }" @click="currentPage = 'home'">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          <span>首页</span>
        </div>
        <div class="menu-item" :class="{ active: currentPage === 'resource' }" @click="currentPage = 'resource'">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect width="18" height="18" x="3" y="3" rx="2"/>
            <line x1="9" x2="15" y1="9" y2="9"/>
            <line x1="9" x2="15" y1="15" y2="15"/>
          </svg>
          <span>教室管理</span>
        </div>
        <div class="menu-item" :class="{ active: currentPage === 'heatmap' }" @click="currentPage = 'heatmap'">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <circle cx="12" cy="12" r="6"/>
            <circle cx="12" cy="12" r="2"/>
          </svg>
          <span>热力图</span>
        </div>
        <div class="menu-item" :class="{ active: currentPage === 'blacklist' }" @click="currentPage = 'blacklist'">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          <span>用户管理</span>
        </div>
        <div class="menu-item" :class="{ active: currentPage === 'reports' }" @click="currentPage = 'reports'">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 20V10"/>
            <path d="M12 20V4"/>
            <path d="M6 20v-6"/>
          </svg>
          <span>预约管理</span>
        </div>
        <div class="menu-item" :class="{ active: currentPage === 'settings' }" @click="currentPage = 'settings'">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
          <span>系统设置</span>
        </div>
      </div>
      <div class="main-content" v-if="currentPage === 'home'">
        <div class="page-header">
          <h2>欢迎回来，管理员</h2>
        </div>
        <div class="dashboard-stats">
          <div class="stat-card">
            <div class="stat-icon">🏢</div>
            <div class="stat-info">
              <div class="stat-value">{{ buildingCount }}</div>
              <div class="stat-label">楼栋数量</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">📚</div>
            <div class="stat-info">
              <div class="stat-value">{{ classroomCount }}</div>
              <div class="stat-label">教室数量</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">💺</div>
            <div class="stat-info">
              <div class="stat-value">{{ seatCount }}</div>
              <div class="stat-label">座位总数</div>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">📊</div>
            <div class="stat-info">
              <div class="stat-value">{{ occupancyRate }}%</div>
              <div class="stat-label">平均使用率</div>
            </div>
          </div>
        </div>
        
      </div>
      <div class="main-content" v-else-if="currentPage === 'resource'">
        <div class="page-header">
          <h2>自习室资源管理</h2>
          <button class="add-btn" @click="resourceTab === 'buildings' ? openAddBuildingModal() : (resourceTab === 'classrooms' ? openAddClassroomModal() : openAddSeatModal())">
            + {{ resourceTab === 'buildings' ? '添加楼栋' : (resourceTab === 'classrooms' ? '添加教室' : '添加座位') }}
          </button>
        </div>
        <div class="resource-tabs">
          <button class="tab-btn" :class="{ active: resourceTab === 'buildings' }" @click="resourceTab = 'buildings'">楼栋管理</button>
          <button class="tab-btn" :class="{ active: resourceTab === 'classrooms' }" @click="resourceTab = 'classrooms'">教室管理</button>
          <button class="tab-btn" :class="{ active: resourceTab === 'seats' }" @click="resourceTab = 'seats'">座位管理</button>
        </div>
        <div class="buildings-list" v-if="resourceTab === 'buildings'">
          <div class="building-card" v-for="building in adminBuildings" :key="building.id">
            <div class="building-info">
              <h4>{{ building.name }}</h4>
              <p>{{ building.description }}</p>
            </div>
            <div class="building-actions">
              <button class="edit-btn" @click="openEditBuildingModal(building)">编辑</button>
              <button class="delete-btn" @click="deleteBuilding(building.id)">删除</button>
            </div>
          </div>
        </div>
        <div v-if="resourceTab === 'classrooms'">
          <div class="classroom-filter">
            <select v-model="classroomFilterBuilding" class="filter-select">
              <option value="">全部楼栋</option>
              <option v-for="building in store.buildings" :key="building.id" :value="building.id">{{ building.name }}</option>
            </select>
          </div>
          <div class="classroom-tabs">
            <button class="tab-btn" :class="{ active: classroomView === 'active' }" @click="classroomView = 'active'">正常教室</button>
            <button class="tab-btn" :class="{ active: classroomView === 'deleted' }" @click="classroomView = 'deleted'">已删除(保留3个月)</button>
          </div>
          <div class="classrooms-list" v-if="classroomView === 'active'">
            <div class="classroom-card" v-for="classroom in filteredClassrooms" :key="classroom.id">
              <div class="classroom-info">
                <h4>{{ classroom.name }}</h4>
                <p>{{ store.getBuildingName(classroom.buildingId) }} - {{ classroom.floor }}楼</p>
                <div class="classroom-tags">
                  <span class="classroom-status" :class="classroom.open ? 'open' : 'closed'">{{ classroom.open ? '开放' : '关闭' }}</span>
                  <span v-if="classroom.hasAirConditioner" class="ac-tag">❄️ 空调</span>
                </div>
              </div>
              <div class="classroom-actions">
                <button class="edit-btn" @click="openEditClassroomModal(classroom)">编辑</button>
                <button class="delete-btn" @click="deleteClassroom(classroom.id)">删除</button>
                <button class="toggle-btn" @click="toggleClassroomStatus(classroom)">{{ classroom.open ? '关闭' : '开放' }}</button>
              </div>
            </div>
          </div>
          <div class="classrooms-list" v-if="classroomView === 'deleted'">
            <div class="classroom-card deleted" v-for="classroom in deletedClassrooms" :key="classroom.id">
              <div class="classroom-info">
                <h4>{{ classroom.name }}</h4>
                <p>{{ store.getBuildingName(classroom.buildingId) }} - {{ classroom.floor }}楼</p>
                <p class="deleted-time">删除时间：{{ classroom.deletedAt ? new Date(classroom.deletedAt).toLocaleString() : '' }}</p>
              </div>
              <div class="classroom-actions">
                <button class="restore-btn" @click="restoreClassroom(classroom.id)">恢复</button>
              </div>
            </div>
          </div>
        </div>
        <div class="seats-list" v-if="resourceTab === 'seats'">
          <div class="seats-filter">
            <select v-model="selectedSeatBuilding" class="filter-select" @change="onSeatBuildingChange">
              <option value="">请选择楼栋</option>
              <option v-for="building in adminBuildings" :key="building.id" :value="building.id">{{ building.name }}</option>
            </select>
            <select v-model="selectedSeatClassroom" class="filter-select">
              <option value="">请选择教室</option>
              <option v-for="classroom in filteredSeatClassrooms" :key="classroom.id" :value="classroom.id">{{ classroom.name }}</option>
            </select>
            <button v-if="selectedSeatClassroom" class="import-btn" @click="openImportSeatsModal">批量导入座位</button>
          </div>
          <div class="seat-grid-admin" v-if="selectedSeatClassroom">
            <div class="seat-admin" v-for="seat in filteredSeats" :key="seat.id" :class="{ 'has-socket': seat.hasSocket, 'deleted': seat.deleted }">
              <div class="seat-content">
                {{ seat.no }}
                <span v-if="seat.hasSocket" class="socket-icon">🔌</span>
              </div>
              <div class="seat-actions">
                <button class="seat-edit-btn" @click="openEditSeatModal(seat)">编辑</button>
                <button class="seat-delete-btn" @click="toggleSeatDeleted(seat)">{{ seat.deleted ? '恢复' : '删除' }}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="main-content" v-else-if="currentPage === 'heatmap'">
        <div class="page-header">
          <h2>实时座位热力图</h2>
        </div>
        <div class="heatmap-filters">
          <select v-model="heatmapBuilding" class="filter-select">
            <option value="">请选择楼栋</option>
            <option v-for="building in adminBuildings" :key="building.id" :value="building.id">{{ building.name }}</option>
          </select>
          <select v-model="heatmapClassroom" class="filter-select">
            <option value="">请选择教室</option>
            <option v-for="classroom in filteredHeatmapClassrooms" :key="classroom.id" :value="classroom.id">{{ classroom.name }}</option>
          </select>
          <button class="refresh-btn" @click="refreshHeatmap">刷新</button>
        </div>
        <div class="heatmap-container" v-if="heatmapClassroom">
          <div class="heatmap-grid">
            <div class="heatmap-seat" v-for="seat in heatmapSeats" :key="seat.id" :class="seat.status">
              <span class="seat-no">{{ seat.no }}</span>
            </div>
          </div>
          <div class="heatmap-legend">
            <div class="legend-item"><span class="legend-color available"></span> 空闲</div>
            <div class="legend-item"><span class="legend-color occupied"></span> 占用</div>
            <div class="legend-item"><span class="legend-color reserved"></span> 预约中</div>
          </div>
        </div>
      </div>
      <div class="main-content" v-else-if="currentPage === 'blacklist'">
        <div class="page-header">
          <h2>用户管理</h2>
          <button class="import-btn" @click="openImportModal">导入学生</button>
        </div>
        <div class="user-tabs">
          <button class="tab-btn" :class="{ active: userTab === 'all' }" @click="userTab = 'all'">全部用户</button>
          <button class="tab-btn" :class="{ active: userTab === 'blacklist' }" @click="userTab = 'blacklist'">黑名单</button>
        </div>
        <div class="user-list" v-if="userTab === 'all'">
          <div class="user-card" v-for="user in allUsers" :key="user.id">
            <div class="user-info">
              <div class="user-avatar">
                <div class="icon-head"></div>
                <div class="icon-body"></div>
              </div>
              <div class="user-details">
                <h4>{{ user.name }}</h4>
                <p>学号：{{ user.studentId }}</p>
                <p>信誉积分：<span :class="user.creditScore >= 80 ? 'high' : 'low'">{{ user.creditScore }}</span>
                  <button class="edit-credit-btn" @click="openEditCreditModal(user)">修改</button>
                </p>
              </div>
            </div>
            <div class="user-status" :class="user.inBlacklist ? 'blacklisted' : 'normal'">
              {{ user.inBlacklist ? '已拉黑' : '正常' }}
            </div>
            <div class="user-actions">
              <button v-if="!user.inBlacklist" class="blacklist-btn" @click="addToBlacklist(user.id)">加入黑名单</button>
              <button v-else class="whitelist-btn" @click="removeFromBlacklist(user.id)">解除黑名单</button>
              <button class="delete-user-btn" @click="confirmDeleteUser(user)">删除</button>
            </div>
          </div>
        </div>
        <div class="blacklist-list" v-if="userTab === 'blacklist'">
          <div class="blacklist-card" v-for="user in blacklistedUsers" :key="user.id">
            <div class="user-info">
              <div class="user-avatar">
                <div class="icon-head"></div>
                <div class="icon-body"></div>
              </div>
              <div class="user-details">
                <h4>{{ user.name }}</h4>
                <p>学号：{{ user.studentId }}</p>
                <p>拉黑原因：{{ user.blacklistReason }}</p>
              </div>
            </div>
            <button class="whitelist-btn" @click="removeFromBlacklist(user.id)">解除黑名单</button>
          </div>
        </div>
      </div>
      <div class="main-content" v-else-if="currentPage === 'reports'">
        <div class="page-header">
          <h2>数据报表分析</h2>
          <button class="export-btn" @click="exportReports">导出报表</button>
        </div>
        <div class="reports-tabs">
          <button class="tab-btn" :class="{ active: reportTab === 'daily' }" @click="reportTab = 'daily'">日均使用率</button>
          <button class="tab-btn" :class="{ active: reportTab === 'hourly' }" @click="reportTab = 'hourly'">时段热度</button>
          <button class="tab-btn" :class="{ active: reportTab === 'booking' }" @click="reportTab = 'booking'">预约统计</button>
        </div>
        <div class="chart-container" v-if="reportTab === 'daily'">
          <h3>近7天日均使用率</h3>
          <div class="bar-chart">
            <div class="chart-bars">
              <div class="bar-item" v-for="(data, index) in dailyUsageData" :key="index">
                <div class="bar" :style="{ height: data.value + '%' }"></div>
                <div class="bar-label">{{ data.label }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="chart-container" v-if="reportTab === 'hourly'">
          <h3>各时段热度分布</h3>
          <div class="line-chart">
            <div class="chart-line">
              <svg viewBox="0 0 800 400" class="line-svg">
                <path :d="hourlyLinePath" fill="none" stroke="#B3B205" stroke-width="2"/>
                <circle v-for="(point, index) in hourlyDataPoints" :key="index" :cx="point.x" :cy="point.y" r="4" fill="#B3B205"/>
              </svg>
              <div class="line-labels">
                <span v-for="(label, index) in hourlyLabels" :key="index">{{ label }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="chart-container" v-if="reportTab === 'booking'">
          <h3>预约统计</h3>
          <div class="stats-grid">
            <div class="stat-item">
              <div class="stat-num">{{ totalBookings }}</div>
              <div class="stat-name">总预约数</div>
            </div>
            <div class="stat-item">
              <div class="stat-num">{{ completedBookings }}</div>
              <div class="stat-name">已完成</div>
            </div>
            <div class="stat-item">
              <div class="stat-num">{{ cancelledBookings }}</div>
              <div class="stat-name">已取消</div>
            </div>
            <div class="stat-item">
              <div class="stat-num">{{ timeoutBookings }}</div>
              <div class="stat-name">已超时</div>
            </div>
          </div>
        </div>
      </div>
      <div class="main-content" v-else-if="currentPage === 'settings'">
        <div class="page-header">
          <h2>系统设置</h2>
        </div>
        <div class="settings-form">
          <div class="form-group">
            <label>预约提前时间（分钟）- 从未开始到待签到</label>
            <input type="number" v-model="settings.advanceMinutes" class="form-input" />
          </div>
          <div class="form-group">
            <label>超时判定时间（分钟）- 开始后多久未签到算超时</label>
            <input type="number" v-model="settings.timeoutMinutes" class="form-input" />
          </div>
          <div class="form-group">
            <label>违约扣分</label>
            <input type="number" v-model="settings.deductionScore" class="form-input" />
          </div>
          <div class="form-group">
            <label>信誉积分刷新周期（月）</label>
            <input type="number" v-model="settings.creditRefreshMonths" class="form-input" />
          </div>
          <div class="form-group">
            <label>最低信誉积分（低于此分数无法预约）</label>
            <input type="number" v-model="settings.minCreditScore" class="form-input" />
          </div>
          <div class="form-group">
            <label>开放时间</label>
            <input type="time" v-model="settings.openTime" class="form-input" />
          </div>
          <div class="form-group">
            <label>关闭时间</label>
            <input type="time" v-model="settings.closeTime" class="form-input" />
          </div>
          <button class="save-settings-btn" @click="saveSettings">保存设置</button>
        </div>
      </div>
    </div>
    <div class="modal-overlay" v-if="showAddBuildingModal" @click="closeAddBuildingModal">
      <div class="modal" @click.stop>
        <div class="modal-header">
          <h3>{{ editingBuilding ? '编辑楼栋' : '添加楼栋' }}</h3>
          <button class="close-btn" @click="closeAddBuildingModal">×</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>楼栋名称</label>
            <input type="text" v-model="buildingForm.name" class="form-input" />
          </div>
          <div class="form-group">
            <label>楼栋描述</label>
            <textarea v-model="buildingForm.description" class="form-input"></textarea>
          </div>
          <button class="submit-btn" @click="saveBuilding">{{ editingBuilding ? '保存修改' : '添加楼栋' }}</button>
        </div>
      </div>
    </div>
    <div class="modal-overlay" v-if="showEditClassroomModal" @click="closeEditClassroomModal">
      <div class="modal" @click.stop>
        <div class="modal-header">
          <h3>编辑教室</h3>
          <button class="close-btn" @click="closeEditClassroomModal">×</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>教室名称</label>
            <input type="text" v-model="classroomForm.name" class="form-input" />
          </div>
          <div class="form-group">
            <label>所属楼栋</label>
            <select v-model="classroomForm.buildingId" class="form-input">
              <option v-for="building in store.buildings" :key="building.id" :value="building.id">{{ building.name }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>楼层</label>
            <input type="number" v-model="classroomForm.floor" class="form-input" />
          </div>
          <div class="form-group">
            <label>开放状态</label>
            <select v-model="classroomForm.open" class="form-input">
              <option :value="true">开放</option>
              <option :value="false">关闭</option>
            </select>
          </div>
          <div class="form-group">
            <label>是否有空调</label>
            <select v-model="classroomForm.hasAirConditioner" class="form-input">
              <option :value="true">有</option>
              <option :value="false">无</option>
            </select>
          </div>
          <button class="submit-btn" @click="saveClassroom">保存修改</button>
        </div>
      </div>
    </div>
    <div class="modal-overlay" v-if="showAddClassroomModal" @click="closeAddClassroomModal">
      <div class="modal" @click.stop>
        <div class="modal-header">
          <h3>添加教室</h3>
          <button class="close-btn" @click="closeAddClassroomModal">×</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>教室名称</label>
            <input type="text" v-model="addClassroomForm.name" class="form-input" />
          </div>
          <div class="form-group">
            <label>所属楼栋</label>
            <select v-model="addClassroomForm.buildingId" class="form-input">
              <option value="">请选择楼栋</option>
              <option v-for="building in store.buildings" :key="building.id" :value="building.id">{{ building.name }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>楼层</label>
            <input type="number" v-model="addClassroomForm.floor" class="form-input" />
          </div>
          <div class="form-group">
            <label>开放状态</label>
            <select v-model="addClassroomForm.open" class="form-input">
              <option :value="true">开放</option>
              <option :value="false">关闭</option>
            </select>
          </div>
          <div class="form-group">
            <label>是否有空调</label>
            <select v-model="addClassroomForm.hasAirConditioner" class="form-input">
              <option :value="true">有</option>
              <option :value="false">无</option>
            </select>
          </div>
          <button class="submit-btn" @click="addClassroom">添加教室</button>
        </div>
      </div>
    </div>
    <div class="modal-overlay" v-if="showAddSeatModal" @click="closeAddSeatModal">
      <div class="modal" @click.stop>
        <div class="modal-header">
          <h3>{{ editingSeat ? '编辑座位' : '添加座位' }}</h3>
          <button class="close-btn" @click="closeAddSeatModal">×</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>所属楼栋</label>
            <select v-model="seatForm.buildingId" class="form-input" @change="onSeatFormBuildingChange">
              <option value="">请选择楼栋</option>
              <option v-for="building in store.buildings" :key="building.id" :value="building.id">{{ building.name }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>所属教室</label>
            <select v-model="seatForm.classroomId" class="form-input">
              <option value="">请选择教室</option>
              <option v-for="classroom in seatFormClassrooms" :key="classroom.id" :value="classroom.id">{{ classroom.name }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>座位编号</label>
            <input type="text" v-model="seatForm.no" class="form-input" />
          </div>
          <div class="form-group">
            <label>是否有插座</label>
            <select v-model="seatForm.hasSocket" class="form-input">
              <option :value="true">有</option>
              <option :value="false">无</option>
            </select>
          </div>
          <button class="submit-btn" @click="saveSeat">{{ editingSeat ? '保存修改' : '添加座位' }}</button>
        </div>
      </div>
    </div>
    <div class="modal-overlay" v-if="showImportModal" @click="closeImportModal">
      <div class="modal" @click.stop>
        <div class="modal-header">
          <h3>导入学生</h3>
          <button class="close-btn" @click="closeImportModal">×</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>学生数据（JSON格式）</label>
            <textarea v-model="importData" class="form-input import-textarea" rows="8" placeholder='[{"name": "学生姓名", "studentId": "学号", "phone": "电话", "email": "邮箱", "creditScore": 100}]'></textarea>
          </div>
          <button class="submit-btn" @click="importStudents">导入</button>
        </div>
      </div>
    </div>
    <div class="modal-overlay" v-if="showImportSeatsModal" @click="closeImportSeatsModal">
      <div class="modal" @click.stop>
        <div class="modal-header">
          <h3>批量导入座位</h3>
          <button class="close-btn" @click="closeImportSeatsModal">×</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>座位数据（JSON格式）</label>
            <textarea v-model="importSeatsData" class="form-input import-textarea" rows="8" placeholder='[{"no": "A-1", "hasSocket": true}, {"no": "A-2", "hasSocket": false}]'></textarea>
          </div>
          <div class="form-group">
            <label>或自动生成座位：</label>
            <div class="auto-generate">
              <label>行数：<input type="number" v-model="autoRows" class="form-input small" min="1" max="26" /></label>
              <label>列数：<input type="number" v-model="autoCols" class="form-input small" min="1" max="50" /></label>
              <button class="generate-btn" @click="generateSeats">自动生成</button>
            </div>
          </div>
          <button class="submit-btn" @click="importSeats">导入座位</button>
        </div>
      </div>
    </div>
    <div class="modal-overlay" v-if="showEditCreditModal" @click="closeEditCreditModal">
      <div class="modal" @click.stop>
        <div class="modal-header">
          <h3>修改信誉积分</h3>
          <button class="close-btn" @click="closeEditCreditModal">×</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>{{ editingCreditUser?.name }}（{{ editingCreditUser?.studentId }}）</label>
            <input type="number" v-model="creditScore" class="form-input" min="0" max="100" />
          </div>
          <button class="submit-btn" @click="saveCreditScore">保存</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCampusStore } from '../store/campusStore'

const router = useRouter()
const store = useCampusStore()

const currentPage = ref('home')
const resourceTab = ref('buildings')
const userTab = ref('all')
const reportTab = ref('daily')
const classroomView = ref('active')

const buildingForm = reactive({
  name: '',
  description: ''
})

const classroomForm = reactive({
  name: '',
  buildingId: '',
  floor: 1,
  open: true,
  hasAirConditioner: false
})

const addClassroomForm = reactive({
  name: '',
  buildingId: '',
  floor: 1,
  open: true,
  hasAirConditioner: false
})

const seatForm = reactive({
  buildingId: '',
  classroomId: '',
  no: '',
  hasSocket: false
})

const settings = reactive({
  advanceMinutes: store.systemSettings.advanceMinutes,
  signinTimeout: store.systemSettings.signinTimeout,
  timeoutMinutes: store.systemSettings.timeoutMinutes,
  deductionScore: store.systemSettings.deductionScore,
  creditRefreshMonths: store.systemSettings.creditRefreshMonths,
  minCreditScore: store.systemSettings.minCreditScore,
  openTime: store.systemSettings.openTime,
  closeTime: store.systemSettings.closeTime
})

const editingBuilding = ref(null)
const editingSeat = ref(null)
const showAddBuildingModal = ref(false)
const showEditClassroomModal = ref(false)
const showAddClassroomModal = ref(false)
const showAddSeatModal = ref(false)
const showImportModal = ref(false)
const showEditCreditModal = ref(false)
const showImportSeatsModal = ref(false)
const importData = ref('')
const importSeatsData = ref('')
const autoRows = ref(4)
const autoCols = ref(6)
const editingCreditUser = ref(null)
const creditScore = ref(100)

const selectedSeatBuilding = ref('')
const selectedSeatClassroom = ref('')
const heatmapBuilding = ref('')
const heatmapClassroom = ref('')
const classroomFilterBuilding = ref('')

const dailyUsageData = [
  { label: '周一', value: 65 },
  { label: '周二', value: 72 },
  { label: '周三', value: 68 },
  { label: '周四', value: 75 },
  { label: '周五', value: 80 },
  { label: '周六', value: 90 },
  { label: '周日', value: 85 }
]

const hourlyData = [
  { hour: '06:00', value: 20 },
  { hour: '08:00', value: 50 },
  { hour: '10:00', value: 70 },
  { hour: '12:00', value: 45 },
  { hour: '14:00', value: 65 },
  { hour: '16:00', value: 75 },
  { hour: '18:00', value: 85 },
  { hour: '20:00', value: 90 },
  { hour: '22:00', value: 60 }
]

const buildingCount = computed(() => store.buildings.length)
const classroomCount = computed(() => store.classrooms.filter(c => !c.deleted).length)
const seatCount = computed(() => {
  let count = 0
  for (const key in store.seats) {
    count += store.seats[key].length
  }
  return count
})
const occupancyRate = computed(() => 72)

const filteredSeatClassrooms = computed(() => {
  if (!selectedSeatBuilding.value) return []
  return store.classrooms.filter(c => c.buildingId === parseInt(selectedSeatBuilding.value) && !c.deleted)
})

const filteredSeats = computed(() => {
  if (!selectedSeatClassroom.value) return []
  return store.seats[selectedSeatClassroom.value] || []
})

const filteredHeatmapClassrooms = computed(() => {
  if (!heatmapBuilding.value) return []
  return store.classrooms.filter(c => c.buildingId === parseInt(heatmapBuilding.value) && !c.deleted)
})

const heatmapSeats = computed(() => {
  if (!heatmapClassroom.value) return []
  const seats = store.seats[heatmapClassroom.value] || []
  return seats.map(seat => ({
    ...seat,
    status: Math.random() > 0.3 ? 'available' : (Math.random() > 0.5 ? 'occupied' : 'reserved')
  }))
})

const filteredClassrooms = computed(() => {
  let classrooms = store.classrooms.filter(c => !c.deleted)
  if (classroomFilterBuilding.value) {
    classrooms = classrooms.filter(c => c.buildingId === parseInt(classroomFilterBuilding.value))
  }
  return classrooms
})

const deletedClassrooms = computed(() => store.getDeletedClassrooms())

const blacklistedUsers = computed(() => store.users.filter(u => u.inBlacklist))
const allUsers = computed(() => store.users)
const adminBuildings = computed(() => store.buildings)

const totalBookings = computed(() => store.bookings.length)
const completedBookings = computed(() => store.bookings.filter(b => b.status === 'completed').length)
const cancelledBookings = computed(() => store.bookings.filter(b => b.status === 'cancelled').length)
const timeoutBookings = computed(() => store.bookings.filter(b => b.status === 'timeout').length)

const hourlyLabels = hourlyData.map(d => d.hour)
const hourlyDataPoints = computed(() => {
  const maxVal = Math.max(...hourlyData.map(d => d.value))
  return hourlyData.map((d, i) => ({
    x: 50 + (i * (700 / (hourlyData.length - 1))),
    y: 350 - ((d.value / maxVal) * 300)
  }))
})

const hourlyLinePath = computed(() => {
  if (hourlyDataPoints.value.length === 0) return ''
  return hourlyDataPoints.value.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
})

const getBuildingName = (id) => {
  const building = store.buildings.find(b => b.id === id)
  return building ? building.name : ''
}

const onSeatBuildingChange = () => {
  selectedSeatClassroom.value = ''
}

const refreshHeatmap = () => {
}

const openAddBuildingModal = () => {
  editingBuilding.value = null
  buildingForm.name = ''
  buildingForm.description = ''
  showAddBuildingModal.value = true
}

const openEditBuildingModal = (building) => {
  editingBuilding.value = building
  buildingForm.name = building.name
  buildingForm.description = building.description
  showAddBuildingModal.value = true
}

const closeAddBuildingModal = () => {
  showAddBuildingModal.value = false
}

const saveBuilding = () => {
  if (!buildingForm.name) {
    alert('请输入楼栋名称')
    return
  }
  if (editingBuilding.value) {
    store.updateBuilding(editingBuilding.value.id, {
      name: buildingForm.name,
      description: buildingForm.description
    })
  } else {
    store.addBuilding({
      name: buildingForm.name,
      description: buildingForm.description
    })
  }
  closeAddBuildingModal()
  alert('保存成功')
}

const deleteBuilding = (id) => {
  if (confirm('确定要删除该楼栋吗？')) {
    store.deleteBuilding(id)
    alert('删除成功')
  }
}

const openEditClassroomModal = (classroom) => {
  classroomForm.name = classroom.name
  classroomForm.buildingId = classroom.buildingId
  classroomForm.floor = classroom.floor
  classroomForm.open = classroom.open
  classroomForm.hasAirConditioner = classroom.hasAirConditioner
  showEditClassroomModal.value = true
}

const closeEditClassroomModal = () => {
  showEditClassroomModal.value = false
}

const saveClassroom = () => {
  if (!classroomForm.name) {
    alert('请输入教室名称')
    return
  }
  const classroom = store.classrooms.find(c => c.id === classroomForm.id)
  if (classroom) {
    store.updateClassroom(classroom.id, {
      name: classroomForm.name,
      buildingId: classroomForm.buildingId,
      floor: classroomForm.floor,
      open: classroomForm.open,
      hasAirConditioner: classroomForm.hasAirConditioner
    })
  }
  closeEditClassroomModal()
  alert('保存成功')
}

const deleteClassroom = (id) => {
  if (confirm('确定要删除该教室吗？')) {
    store.deleteClassroom(id)
    alert('删除成功')
  }
}

const toggleClassroomStatus = (classroom) => {
  store.updateClassroom(classroom.id, { open: !classroom.open })
}

const restoreClassroom = (id) => {
  if (confirm('确定要恢复该教室吗？')) {
    store.restoreClassroom(id)
    alert('恢复成功')
  }
}

const openAddClassroomModal = () => {
  addClassroomForm.name = ''
  addClassroomForm.buildingId = ''
  addClassroomForm.floor = 1
  addClassroomForm.open = true
  showAddClassroomModal.value = true
}

const closeAddClassroomModal = () => {
  showAddClassroomModal.value = false
}

const addClassroom = () => {
  if (!addClassroomForm.name || !addClassroomForm.buildingId) {
    alert('请填写完整信息')
    return
  }
  store.addClassroom({
    name: addClassroomForm.name,
    buildingId: parseInt(addClassroomForm.buildingId),
    floor: addClassroomForm.floor,
    open: addClassroomForm.open,
    hasAirConditioner: addClassroomForm.hasAirConditioner
  })
  closeAddClassroomModal()
  alert('添加成功')
}

const openAddSeatModal = () => {
  editingSeat.value = null
  seatForm.buildingId = ''
  seatForm.classroomId = ''
  seatForm.no = ''
  seatForm.hasSocket = false
  showAddSeatModal.value = true
}

const openEditSeatModal = (seat) => {
  editingSeat.value = seat
  seatForm.no = seat.no
  seatForm.hasSocket = seat.hasSocket
  showAddSeatModal.value = true
}

const closeAddSeatModal = () => {
  showAddSeatModal.value = false
}

const openImportSeatsModal = () => {
  importSeatsData.value = ''
  autoRows.value = 4
  autoCols.value = 6
  showImportSeatsModal.value = true
}

const closeImportSeatsModal = () => {
  showImportSeatsModal.value = false
}

const generateSeats = () => {
  const rows = autoRows.value || 4
  const cols = autoCols.value || 6
  const seats = []
  for (let i = 0; i < rows; i++) {
    const row = String.fromCharCode(65 + i)
    for (let j = 1; j <= cols; j++) {
      seats.push({
        no: `${row}-${j}`,
        hasSocket: j % 4 === 0 || j % 4 === 1
      })
    }
  }
  importSeatsData.value = JSON.stringify(seats, null, 2)
}

const importSeats = () => {
  if (!importSeatsData.value.trim()) {
    alert('请输入座位数据或自动生成座位')
    return
  }
  try {
    const seats = JSON.parse(importSeatsData.value)
    const addedCount = store.importSeats(parseInt(selectedSeatClassroom.value), seats)
    closeImportSeatsModal()
    alert(`成功导入 ${addedCount} 个座位（重复座位已跳过）`)
  } catch (e) {
    alert('JSON格式错误，请检查数据格式')
  }
}

const onSeatFormBuildingChange = () => {
  seatForm.classroomId = ''
}

const seatFormClassrooms = computed(() => {
  if (!seatForm.buildingId) return []
  return store.classrooms.filter(c => c.buildingId === parseInt(seatForm.buildingId) && !c.deleted)
})

const saveSeat = () => {
  if (!seatForm.classroomId || !seatForm.no) {
    alert('请填写完整信息')
    return
  }
  if (editingSeat.value) {
    store.updateSeat(seatForm.classroomId, editingSeat.value.id, {
      no: seatForm.no,
      hasSocket: seatForm.hasSocket
    })
  } else {
    store.addSeat(seatForm.classroomId, {
      no: seatForm.no,
      hasSocket: seatForm.hasSocket
    })
  }
  closeAddSeatModal()
  alert('保存成功')
}

const toggleSeatDeleted = (seat) => {
  store.toggleSeatDeleted(seatForm.classroomId, seat.id)
}

const addToBlacklist = (id) => {
  store.addToBlacklist(id, '管理员手动拉黑')
  alert('已加入黑名单')
}

const removeFromBlacklist = (id) => {
  store.removeFromBlacklist(id)
  alert('已解除黑名单')
}

const exportReports = () => {
  const reportData = {
    dailyUsage: dailyUsageData,
    hourlyData: hourlyData,
    totalBookings: totalBookings.value,
    completedBookings: completedBookings.value,
    cancelledBookings: cancelledBookings.value,
    timeoutBookings: timeoutBookings.value,
    exportTime: new Date().toISOString()
  }
  const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `reports_${new Date().toISOString().split('T')[0]}.json`
  a.click()
  URL.revokeObjectURL(url)
}

const openImportModal = () => {
  importData.value = ''
  showImportModal.value = true
}

const closeImportModal = () => {
  showImportModal.value = false
}

const importStudents = () => {
  if (!importData.value) {
    alert('请输入学生数据')
    return
  }
  try {
    const students = JSON.parse(importData.value)
    store.importUsers(students)
    closeImportModal()
    alert('导入成功')
  } catch (e) {
    alert('JSON格式错误')
  }
}

const openEditCreditModal = (user) => {
  editingCreditUser.value = user
  creditScore.value = user.creditScore
  showEditCreditModal.value = true
}

const closeEditCreditModal = () => {
  showEditCreditModal.value = false
}

const saveCreditScore = () => {
  if (!editingCreditUser.value) return
  store.updateCreditScore(editingCreditUser.value.id, creditScore.value)
  closeEditCreditModal()
  alert('信誉积分修改成功')
}

const confirmDeleteUser = (user) => {
  if (confirm(`确定要删除学生 ${user.name}（学号：${user.studentId}）吗？此操作不可恢复！`)) {
    store.deleteUser(user.id)
    alert('删除成功')
  }
}

const saveSettings = () => {
  store.updateSystemSettings({
    advanceMinutes: settings.advanceMinutes,
    timeoutMinutes: settings.timeoutMinutes,
    deductionScore: settings.deductionScore,
    creditRefreshMonths: settings.creditRefreshMonths,
    minCreditScore: settings.minCreditScore,
    openTime: settings.openTime,
    closeTime: settings.closeTime
  })
  alert('设置保存成功')
}

const handleLogout = () => {
  router.push('/')
}
</script>

<style scoped>
.admin-page {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #F2F4DB;
}

.header-bar {
  height: 60px;
  background: #3B3925;
  display: flex;
  align-items: center;
  padding: 0 24px;
  justify-content: space-between;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-icon {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.header-icon .icon-circle {
  width: 20px;
  height: 20px;
  background: #FFFEC1;
  border-radius: 50%;
}

.header-icon .icon-triangle {
  width: 30px;
  height: 22px;
  background: #FFFEC1;
  clip-path: polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%);
}

.header-text {
  color: #FFFEC1;
  font-size: 18px;
  font-weight: bold;
}

.logout-btn {
  background: none;
  color: #FFFEC1;
  border: 1px solid #FFFEC1;
  padding: 6px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.logout-btn:hover {
  background: rgba(255, 254, 193, 0.1);
}

.content {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.sidebar {
  width: 200px;
  background: #FFFFFF;
  display: flex;
  flex-direction: column;
  padding-top: 20px;
  border-right: 1px solid #CAC27D;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  color: #626363;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.menu-item:hover {
  background: #F2F4DB;
}

.menu-item.active {
  background: #CAC27D;
  color: #3B3925;
}

.main-content {
  flex: 1;
  padding: 24px;
  overflow-y: auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.page-header h2 {
  color: #3B3925;
  font-size: 24px;
}

.add-btn {
  background: #B3B205;
  color: #FFFFFF;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.add-btn:hover {
  background: #9a9904;
}

.dashboard-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 32px;
}

.stat-card {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.stat-icon {
  font-size: 36px;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #3B3925;
}

.stat-label {
  font-size: 14px;
  color: #626363;
}

.dashboard-section {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.dashboard-section h3 {
  color: #3B3925;
  margin-bottom: 16px;
}

.booking-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.booking-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: #F2F4DB;
  border-radius: 8px;
}

.booking-info {
  display: flex;
  gap: 16px;
}

.room-name {
  font-weight: bold;
  color: #3B3925;
}

.seat-no {
  color: #626363;
}

.booking-time {
  color: #626363;
}

.booking-status {
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
}

.booking-status.completed {
  background: #E8F5E9;
  color: #4CAF50;
}

.booking-status.waiting_signin {
  background: #FFF3E0;
  color: #FF9800;
}

.booking-status.not_started {
  background: #E3F2FD;
  color: #2196F3;
}

.resource-tabs, .user-tabs, .reports-tabs {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
}

.tab-btn {
  background: #FFFFFF;
  color: #626363;
  border: 1px solid #CAC27D;
  padding: 8px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.tab-btn.active {
  background: #B3B205;
  color: #FFFFFF;
  border-color: #B3B205;
}

.buildings-list, .classrooms-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.building-card, .classroom-card {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.building-info h4, .classroom-info h4 {
  color: #3B3925;
  margin-bottom: 8px;
}

.building-info p, .classroom-info p {
  color: #626363;
  font-size: 14px;
}

.classroom-status {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  margin-top: 8px;
}

.classroom-status.open {
  background: #E8F5E9;
  color: #4CAF50;
}

.classroom-status.closed {
  background: #FFEBEE;
  color: #F44336;
}

.building-actions, .classroom-actions {
  display: flex;
  gap: 8px;
}

.building-actions .edit-btn, .classroom-actions .edit-btn {
  background: none;
  color: #B3B205;
  border: 1px solid #B3B205;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
}

.building-actions .delete-btn, .classroom-actions .delete-btn {
  background: none;
  color: #F44336;
  border: 1px solid #F44336;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
}

.classroom-actions .toggle-btn {
  background: #B3B205;
  color: #FFFFFF;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
}

.seats-filter {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
}

.filter-select {
  padding: 8px 12px;
  border: 1px solid #CAC27D;
  border-radius: 6px;
  background: #FFFFFF;
  color: #3B3925;
}

.seat-grid-admin {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 12px;
}

.seat-admin {
  background: #E8F5E9;
  border-radius: 8px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  position: relative;
}

.seat-admin.has-socket {
  background: #FFF3E0;
}

.seat-admin.deleted {
  background: #F5F5F5;
  opacity: 0.6;
}

.seat-content {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  color: #3B3925;
  font-weight: 500;
}

.socket-icon {
  font-size: 12px;
}

.seat-actions {
  display: flex;
  gap: 6px;
}

.seat-edit-btn {
  background: none;
  color: #B3B205;
  border: 1px solid #B3B205;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.seat-delete-btn {
  background: none;
  color: #F44336;
  border: 1px solid #F44336;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.heatmap-filters {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
}

.refresh-btn {
  background: #B3B205;
  color: #FFFFFF;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
}

.heatmap-container {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.heatmap-grid {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 12px;
  margin-bottom: 24px;
}

.heatmap-seat {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s;
}

.heatmap-seat:hover {
  transform: scale(1.1);
}

.heatmap-seat.available {
  background: #E8F5E9;
}

.heatmap-seat.occupied {
  background: #FFEBEE;
}

.heatmap-seat.reserved {
  background: #FFF3E0;
}

.seat-no {
  font-size: 12px;
  color: #3B3925;
}

.heatmap-legend {
  display: flex;
  gap: 24px;
  justify-content: center;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #626363;
}

.legend-color {
  width: 24px;
  height: 24px;
  border-radius: 4px;
}

.legend-color.available {
  background: #E8F5E9;
}

.legend-color.occupied {
  background: #FFEBEE;
}

.legend-color.reserved {
  background: #FFF3E0;
}

.user-list, .blacklist-list {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.user-card, .blacklist-card {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.user-info {
  display: flex;
  gap: 16px;
}

.user-avatar {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.user-avatar .icon-head {
  width: 40px;
  height: 40px;
  background: #CAC27D;
  border-radius: 50%;
}

.user-avatar .icon-body {
  width: 56px;
  height: 32px;
  background: #CAC27D;
  clip-path: polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%);
}

.user-details h4 {
  color: #3B3925;
  margin-bottom: 4px;
}

.user-details p {
  color: #626363;
  font-size: 14px;
}

.user-details p span.high {
  color: #4CAF50;
}

.user-details p span.low {
  color: #F44336;
}

.user-status {
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
}

.user-status.normal {
  background: #E8F5E9;
  color: #4CAF50;
}

.user-status.blacklisted {
  background: #FFEBEE;
  color: #F44336;
}

.blacklist-btn {
  background: #F44336;
  color: #FFFFFF;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
}

.whitelist-btn {
  background: #4CAF50;
  color: #FFFFFF;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
}

.user-actions {
  display: flex;
  gap: 8px;
}

.edit-credit-btn {
  background: #B3B205;
  color: #FFFFFF;
  border: none;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  margin-left: 8px;
}

.delete-user-btn {
  background: #626363;
  color: #FFFFFF;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
}

.export-btn, .import-btn {
  background: #653005;
  color: #FFFFFF;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.export-btn:hover, .import-btn:hover {
  background: #4a2304;
}

.import-textarea {
  width: 100%;
  box-sizing: border-box;
}

.auto-generate {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}

.auto-generate .form-input.small {
  width: 80px;
}

.generate-btn {
  background: #653005;
  color: #FFFFFF;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.generate-btn:hover {
  background: #4a2304;
}

.chart-container {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.chart-container h3 {
  color: #3B3925;
  margin-bottom: 24px;
}

.bar-chart {
  height: 300px;
}

.chart-bars {
  display: flex;
  justify-content: space-around;
  align-items: flex-end;
  height: 100%;
  padding-bottom: 40px;
}

.bar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.bar {
  width: 60px;
  background: #B3B205;
  border-radius: 8px 8px 0 0;
  transition: height 0.5s;
}

.bar-label {
  font-size: 12px;
  color: #626363;
}

.line-chart {
  height: 300px;
}

.chart-line {
  position: relative;
  height: 100%;
}

.line-svg {
  width: 100%;
  height: 250px;
}

.line-labels {
  display: flex;
  justify-content: space-around;
  padding-top: 8px;
}

.line-labels span {
  font-size: 12px;
  color: #626363;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.stat-item {
  text-align: center;
  padding: 20px;
  background: #F2F4DB;
  border-radius: 12px;
}

.stat-num {
  font-size: 32px;
  font-weight: bold;
  color: #3B3925;
}

.stat-name {
  font-size: 14px;
  color: #626363;
  margin-top: 8px;
}

.settings-form {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  max-width: 500px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  color: #3B3925;
  margin-bottom: 8px;
  font-weight: 500;
}

.form-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #CAC27D;
  border-radius: 6px;
  font-size: 14px;
  color: #3B3925;
}

.save-settings-btn {
  background: #B3B205;
  color: #FFFFFF;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  width: 100%;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 24px;
  width: 400px;
  max-height: 80vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.modal-header h3 {
  color: #3B3925;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  color: #626363;
  cursor: pointer;
}

.modal-body {
  display: flex;
  flex-direction: column;
}

.submit-btn {
  background: #B3B205;
  color: #FFFFFF;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  margin-top: 20px;
}
</style>