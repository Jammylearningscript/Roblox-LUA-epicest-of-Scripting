import { useCallback, useState } from "react"
import { Box, Flex, Heading, Icon, Text, VStack } from "@chakra-ui/react"
import { Drawer, Portal, CloseButton } from "@chakra-ui/react"
import { ColorModeButton } from "@/components/ui/color-mode"
import {
  LuBox,
  LuDatabase,
  LuPuzzle,
  LuCog,
  LuCpu,
  LuSignal,
  LuChartNetwork,
  LuBinary,
  LuMenu,
  LuGitCompare,
} from "react-icons/lu"
import { topics } from "@/data/topics"
import { Sidebar } from "@/components/Sidebar"
import { TopicViewer } from "@/components/TopicViewer"
import { TopicComparison } from "@/components/TopicComparison"

const iconMap: Record<string, React.ElementType> = {
  LuBox,
  LuDatabase,
  LuPuzzle,
  LuCog,
  LuCpu,
  LuSignal,
  LuChartNetwork,
  LuBinary,
}

const difficultyColor: Record<string, string> = {
  Beginner: "green",
  Intermediate: "orange",
  Advanced: "red",
}

function MobileSidebar({
  topics: topicList,
  activeIndex,
  visitedSet,
  onSelect,
  open,
  onOpenChange,
}: {
  topics: typeof topics
  activeIndex: number
  visitedSet: Set<string>
  onSelect: (index: number) => void
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Drawer.Root open={open} onOpenChange={(e) => onOpenChange(e.open)} placement="start" size="xs">
      <Portal>
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.Header>
              <Drawer.Title>Roblox LUA Patterns</Drawer.Title>
            </Drawer.Header>
            <Drawer.Body p="2">
              <VStack gap="1" align="stretch">
                {topicList.map((topic, index) => {
                  const isActive = index === activeIndex
                  const isVisited = visitedSet.has(topic.id)
                  const IconComponent = iconMap[topic.iconName] || LuBox

                  return (
                    <Box
                      key={topic.id}
                      onClick={() => {
                        onSelect(index)
                        onOpenChange(false)
                      }}
                      cursor="pointer"
                      borderRadius="md"
                      bg={isActive ? "bg.subtle" : "transparent"}
                      borderLeftWidth={isActive ? "3px" : "3px"}
                      borderLeftColor={isActive ? `${topic.colorPalette}.500` : "transparent"}
                      _hover={{ bg: isActive ? "bg.subtle" : "bg.muted" }}
                      px="3"
                      py="2.5"
                    >
                      <Flex align="center" gap="3">
                        <Flex
                          w="8"
                          h="8"
                          borderRadius="md"
                          bg={`${topic.colorPalette}.100`}
                          color={`${topic.colorPalette}.600`}
                          _dark={{
                            bg: `${topic.colorPalette}.900`,
                            color: `${topic.colorPalette}.300`,
                          }}
                          align="center"
                          justify="center"
                          flexShrink={0}
                        >
                          <Icon fontSize="md">
                            <IconComponent />
                          </Icon>
                        </Flex>
                        <Box flex="1" minW="0">
                          <Text
                            fontSize="sm"
                            fontWeight={isActive ? "semibold" : "medium"}
                            color={isActive ? "fg" : "fg.muted"}
                            truncate
                          >
                            {topic.title.split(" (")[0]}
                          </Text>
                          <Flex gap="1.5" mt="0.5" align="center">
                            <Box
                              fontSize="2xs"
                              px="1.5"
                              py="0"
                              borderRadius="sm"
                              bg={`${difficultyColor[topic.difficulty]}.100`}
                              color={`${difficultyColor[topic.difficulty]}.700`}
                              _dark={{
                                bg: `${difficultyColor[topic.difficulty]}.900`,
                                color: `${difficultyColor[topic.difficulty]}.300`,
                              }}
                              fontWeight="medium"
                              lineHeight="1.5"
                            >
                              {topic.difficulty}
                            </Box>
                            {isVisited && !isActive && (
                              <Text fontSize="2xs" color="fg.subtle">
                                Visited
                              </Text>
                            )}
                          </Flex>
                        </Box>
                      </Flex>
                    </Box>
                  )
                })}
              </VStack>
            </Drawer.Body>
            <Drawer.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Drawer.CloseTrigger>
          </Drawer.Content>
        </Drawer.Positioner>
      </Portal>
    </Drawer.Root>
  )
}

function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [visitedSet, setVisitedSet] = useState<Set<string>>(new Set())
  const [mobileOpen, setMobileOpen] = useState(false)
  const [comparisonOpen, setComparisonOpen] = useState(false)

  const handleSelect = useCallback((index: number) => {
    setActiveIndex(index)
  }, [])

  const handleVisited = useCallback((id: string) => {
    setVisitedSet((prev) => {
      if (prev.has(id)) return prev
      const next = new Set(prev)
      next.add(id)
      return next
    })
  }, [])

  const activeTopic = topics[activeIndex]

  return (
    <Flex h="100vh" overflow="hidden" bg="bg">
      {/* Desktop Sidebar */}
      <Sidebar
        topics={topics}
        activeIndex={activeIndex}
        visitedSet={visitedSet}
        onSelect={handleSelect}
      />

      {/* Main Area */}
      <Flex flex="1" flexDir="column" overflow="hidden">
        {/* Top Bar */}
        <Flex
          h="14"
          px="4"
          bg="bg.panel"
          borderBottomWidth="1px"
          borderColor="border"
          align="center"
          justify="space-between"
          flexShrink={0}
        >
          <Flex align="center" gap="3">
            {/* Mobile menu button */}
            <Box
              as="button"
              display={{ base: "flex", md: "none" }}
              onClick={() => setMobileOpen(true)}
              p="2"
              borderRadius="md"
              _hover={{ bg: "bg.muted" }}
              color="fg.muted"
            >
              <Icon fontSize="lg">
                <LuMenu />
              </Icon>
            </Box>
            <Box hideBelow="md">
              <Text fontSize="sm" color="fg.muted">
                {activeTopic.title}
              </Text>
            </Box>
          </Flex>
          <Flex align="center" gap="2">
            <Box
              as="button"
              onClick={() => setComparisonOpen(true)}
              display="flex"
              alignItems="center"
              gap="1.5"
              px="3"
              py="1.5"
              borderRadius="md"
              bg="bg.subtle"
              borderWidth="1px"
              borderColor="border"
              _hover={{ bg: "bg.muted" }}
              cursor="pointer"
              transition="background 0.15s"
            >
              <Icon fontSize="sm" color="fg.muted">
                <LuGitCompare />
              </Icon>
              <Text fontSize="xs" fontWeight="medium" color="fg.muted">
                Compare
              </Text>
            </Box>
            <ColorModeButton />
          </Flex>
        </Flex>

        {/* Content */}
        <TopicViewer
          key={activeTopic.id}
          topic={activeTopic}
          onVisited={handleVisited}
        />
      </Flex>

      {/* Mobile Sidebar Drawer */}
      <MobileSidebar
        topics={topics}
        activeIndex={activeIndex}
        visitedSet={visitedSet}
        onSelect={handleSelect}
        open={mobileOpen}
        onOpenChange={setMobileOpen}
      />

      {/* Comparison Drawer */}
      <TopicComparison
        topics={topics}
        open={comparisonOpen}
        onOpenChange={setComparisonOpen}
      />
    </Flex>
  )
}

export default App
