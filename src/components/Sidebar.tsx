import { Box, Flex, Heading, Icon, Text, VStack } from "@chakra-ui/react"
import { Progress } from "@chakra-ui/react"
import {
  LuBox,
  LuDatabase,
  LuPuzzle,
  LuCog,
  LuCpu,
  LuSignal,
  LuChartNetwork,
  LuBinary,
} from "react-icons/lu"
import type { Topic } from "@/data/topics"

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

interface SidebarProps {
  topics: Topic[]
  activeIndex: number
  visitedSet: Set<string>
  onSelect: (index: number) => void
}

export function Sidebar({ topics, activeIndex, visitedSet, onSelect }: SidebarProps) {
  const progress = Math.round((visitedSet.size / topics.length) * 100)

  return (
    <Box
      w="280px"
      minW="280px"
      h="100vh"
      bg="bg.panel"
      borderRightWidth="1px"
      borderColor="border"
      display="flex"
      flexDir="column"
      overflow="hidden"
      hideBelow="md"
    >
      <Box p="5" pb="3">
        <Heading size="md" color="fg" mb="1">
          Roblox LUA
        </Heading>
        <Text fontSize="xs" color="fg.muted" mb="4">
          Architecture Patterns
        </Text>
        <Box>
          <Flex justify="space-between" mb="1">
            <Text fontSize="xs" color="fg.muted">
              Progress
            </Text>
            <Text fontSize="xs" color="fg.muted">
              {visitedSet.size}/{topics.length}
            </Text>
          </Flex>
          <Progress.Root value={progress} size="xs" colorPalette="teal">
            <Progress.Track>
              <Progress.Range />
            </Progress.Track>
          </Progress.Root>
        </Box>
      </Box>

      <Box flex="1" overflowY="auto" px="3" pb="4">
        <VStack gap="1" align="stretch">
          {topics.map((topic, index) => {
            const isActive = index === activeIndex
            const isVisited = visitedSet.has(topic.id)
            const IconComponent = iconMap[topic.iconName] || LuBox

            return (
              <Box
                key={topic.id}
                onClick={() => onSelect(index)}
                cursor="pointer"
                borderRadius="md"
                bg={isActive ? "bg.subtle" : "transparent"}
                borderLeftWidth={isActive ? "3px" : "3px"}
                borderLeftColor={isActive ? `${topic.colorPalette}.500` : "transparent"}
                _hover={{ bg: isActive ? "bg.subtle" : "bg.muted" }}
                transition="all 0.15s"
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
      </Box>
    </Box>
  )
}
